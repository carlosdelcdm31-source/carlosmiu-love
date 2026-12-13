import { NextResponse } from "next/server";
import { getCloudinary } from "@/lib/cloudinary";
import { adminDb } from "@/lib/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const AUDIO_FORMATS = ["mp3", "m4a", "wav", "aac", "ogg"];

const VIDEO_FORMATS = [
  "mp4", "mov", "webm", "m4v", "avi", "mkv",
  "mpeg", "mpg", "flv", "3gp", "ogv",
];

function getCollection(publicId: string, assetFolder?: string) {
  const folder =
    assetFolder || publicId.split("/").slice(0, -1).join("/");

  const firstFolder = folder.split("/")[0];

  if (firstFolder === "Queen") return "Queen";
  if (firstFolder === "King") return "King";

  return "Queen-King";
}

function getFileName(item: any) {
  return (
    item.original_filename ||
    item.filename ||
    item.public_id?.split("/").pop() ||
    "Archivo sin nombre"
  );
}

async function searchFormats(cloudinary: any, formats: string[]) {
  const results = await Promise.all(
    formats.map((format) =>
      cloudinary.search
        .expression(`resource_type:video AND format:${format}`)
        .sort_by("created_at", "desc")
        .max_results(500)
        .execute()
    )
  );

  const assets = new Map<string, any>();

  for (const result of results) {
    for (const item of result.resources || []) {
      if (item.asset_id) {
        assets.set(item.asset_id, item);
      }
    }
  }

  return Array.from(assets.values());
}

export async function GET() {
  try {
    const cloudinary = getCloudinary();

    const [
      imageResult,
      videoItems,
      audioItems,
      metadataSnapshot,
    ] = await Promise.all([
      cloudinary.search
        .expression("resource_type:image")
        .sort_by("created_at", "desc")
        .max_results(500)
        .execute(),

      searchFormats(cloudinary, VIDEO_FORMATS),

      searchFormats(cloudinary, AUDIO_FORMATS),

      adminDb.collection("media_metadata").get(),
    ]);

    const metadata = new Map<string, Record<string, any>>();

    metadataSnapshot.forEach((entry) => {
      if (entry.id !== "_init") {
        metadata.set(
          entry.id,
          entry.data() as Record<string, any>
        );
      }
    });

    const normalize = (
      item: any,
      detectedType: "image" | "video" | "audio"
    ) => {
      const saved = metadata.get(item.asset_id) || {};

      const resourceType =
        saved.resource_type === "audio" ||
        saved.resource_type === "video" ||
        saved.resource_type === "image"
          ? saved.resource_type
          : detectedType;

      return {
        id: item.asset_id,
        public_id: item.public_id,

        name:
          typeof saved.name === "string" && saved.name.trim()
            ? saved.name
            : getFileName(item),

        original_filename:
          typeof saved.original_filename === "string"
            ? saved.original_filename
            : getFileName(item),

        url: item.secure_url,
        resource_type: resourceType,
        cloudinary_resource_type: item.resource_type,
        format: item.format,
        width: item.width,
        height: item.height,
        duration: item.duration,
        bytes: item.bytes,
        created_at: item.created_at,
        folder: item.asset_folder || "",

        collection:
          saved.collection === "Queen" ||
          saved.collection === "King" ||
          saved.collection === "Queen-King"
            ? saved.collection
            : getCollection(item.public_id, item.asset_folder),

        hidden: saved.hidden === true,

        ...(resourceType === "video"
          ? {
              thumbnail_url: cloudinary.url(item.public_id, {
                resource_type: "video",
                format: "jpg",
                secure: true,
                transformation: [
                  { start_offset: "1" },
                  {
                    width: 900,
                    crop: "limit",
                    quality: "auto",
                  },
                ],
              }),
            }
          : {}),
      };
    };

    const allItems = [
      ...(imageResult.resources || []).map((item: any) =>
        normalize(item, "image")
      ),

      ...videoItems.map((item: any) =>
        normalize(item, "video")
      ),

      ...audioItems.map((item: any) =>
        normalize(item, "audio")
      ),
    ];

    const unique = new Map<string, any>();

    for (const item of allItems) {
      const existing = unique.get(item.id);

      if (!existing || item.resource_type === "audio") {
        unique.set(item.id, item);
      }
    }

    const media = Array.from(unique.values())
      .filter((item) => !item.hidden)
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() -
          new Date(a.created_at).getTime()
      );

    return NextResponse.json(
      {
        success: true,
        total: media.length,
        images: media.filter(
          (item) => item.resource_type === "image"
        ).length,
        videos: media.filter(
          (item) => item.resource_type === "video"
        ).length,
        audios: media.filter(
          (item) => item.resource_type === "audio"
        ).length,
        media,
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("Admin media error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "No se pudo cargar la biblioteca multimedia.",
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}