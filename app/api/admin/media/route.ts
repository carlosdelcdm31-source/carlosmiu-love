
import { NextResponse } from "next/server";
import { getCloudinary } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

const AUDIO_FORMATS = ["mp3", "m4a", "wav", "aac", "ogg"];

const VIDEO_FORMATS = [
  "mp4",
  "mov",
  "webm",
  "m4v",
  "avi",
  "mkv",
  "mpeg",
  "mpg",
  "flv",
  "3gp",
  "ogv",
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
    item.filename ||
    item.original_filename ||
    item.public_id?.split("/").pop() ||
    "Archivo sin nombre"
  );
}

export async function GET() {
  try {
    const cloudinary = getCloudinary();

    const videoExpression = VIDEO_FORMATS
      .map((format) => `format:${format}`)
      .join(" OR ");

    const audioExpression = AUDIO_FORMATS
      .map((format) => `format:${format}`)
      .join(" OR ");

    const [imageResult, videoResult, audioResult] =
      await Promise.all([
        cloudinary.search
          .expression("resource_type:image")
          .sort_by("created_at", "desc")
          .max_results(500)
          .execute(),

        cloudinary.search
          .expression(
            `resource_type:video AND (${videoExpression})`
          )
          .sort_by("created_at", "desc")
          .max_results(500)
          .execute(),

        cloudinary.search
          .expression(
            `resource_type:video AND (${audioExpression})`
          )
          .sort_by("created_at", "desc")
          .max_results(500)
          .execute(),
      ]);

    const images = imageResult.resources.map((item: any) => ({
      id: item.asset_id,
      public_id: item.public_id,
      name: getFileName(item),
      url: item.secure_url,
      resource_type: "image",
      format: item.format,
      width: item.width,
      height: item.height,
      bytes: item.bytes,
      created_at: item.created_at,
      folder: item.asset_folder || "",
      collection: getCollection(
        item.public_id,
        item.asset_folder
      ),
    }));

    const videos = videoResult.resources.map((item: any) => ({
      id: item.asset_id,
      public_id: item.public_id,
      name: getFileName(item),
      url: item.secure_url,
      thumbnail_url: cloudinary.url(item.public_id, {
        resource_type: "video",
        format: "jpg",
        secure: true,
        transformation: [
          { start_offset: "1" },
          { width: 900, crop: "limit", quality: "auto" },
        ],
      }),
      resource_type: "video",
      format: item.format,
      width: item.width,
      height: item.height,
      duration: item.duration,
      bytes: item.bytes,
      created_at: item.created_at,
      folder: item.asset_folder || "",
      collection: getCollection(
        item.public_id,
        item.asset_folder
      ),
    }));

    const audios = audioResult.resources.map((item: any) => ({
      id: item.asset_id,
      public_id: item.public_id,
      name: getFileName(item),
      url: item.secure_url,
      resource_type: "audio",
      format: item.format,
      duration: item.duration,
      bytes: item.bytes,
      created_at: item.created_at,
      folder: item.asset_folder || "",
      collection: getCollection(
        item.public_id,
        item.asset_folder
      ),
    }));

    const media = [...images, ...videos, ...audios].sort(
      (a, b) =>
        new Date(b.created_at).getTime() -
        new Date(a.created_at).getTime()
    );

    return NextResponse.json(
      {
        success: true,
        total: media.length,
        images: images.length,
        videos: videos.length,
        audios: audios.length,
        media,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Admin media error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "No se pudo cargar la biblioteca multimedia.",
      },
      { status: 500 }
    );
  }
}
