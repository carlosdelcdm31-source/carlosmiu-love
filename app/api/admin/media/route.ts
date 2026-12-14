import { NextResponse } from "next/server";
import { getCloudinary } from "@/lib/cloudinary";
import { adminAuth, adminDb } from "@/lib/firebase-admin";
import { FieldValue } from "firebase-admin/firestore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Album = "Queen" | "King" | "Queen-King";
type MediaType = "image" | "video" | "audio";

const ADMIN_EMAILS = new Set([
  "carlos.del.cdm31@gmail.com",
  "0310nguyenthuy1@gmail.com",
]);

const AUDIO_FORMATS = ["mp3", "m4a", "wav", "aac", "ogg"];

const VIDEO_FORMATS = [
  "mp4", "mov", "webm", "m4v", "avi",
  "mkv", "mpeg", "mpg", "flv", "3gp", "ogv",
];

async function verifyAdmin(request: Request): Promise<boolean> {
  const authorization = request.headers.get("authorization") || "";
  const match = authorization.match(/^Bearer\s+(.+)$/i);

  if (!match) return false;

  try {
    const decoded = await adminAuth.verifyIdToken(match[1]);
    const email = decoded.email?.trim().toLowerCase() || "";
    return ADMIN_EMAILS.has(email);
  } catch {
    return false;
  }
}

function validAlbum(value: unknown): value is Album {
  return (
    value === "Queen" ||
    value === "King" ||
    value === "Queen-King"
  );
}

function getCollection(publicId: string, assetFolder?: string): Album {
  const folder =
    assetFolder || publicId.split("/").slice(0, -1).join("/");

  const firstFolder = folder.split("/")[0];

  if (firstFolder === "Queen") return "Queen";
  if (firstFolder === "King") return "King";

  return "Queen-King";
}

function getFileName(item: any): string {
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

// GET: cargar biblioteca multimedia.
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
        metadata.set(entry.id, entry.data() as Record<string, any>);
      }
    });

    const normalize = (
      item: any,
      detectedType: MediaType
    ) => {
      const saved = metadata.get(item.asset_id) || {};

      const resourceType: MediaType =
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

        collection: validAlbum(saved.collection)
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
        images: media.filter((item) => item.resource_type === "image").length,
        videos: media.filter((item) => item.resource_type === "video").length,
        audios: media.filter((item) => item.resource_type === "audio").length,
        media,
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("Admin media GET error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "No se pudo cargar la biblioteca multimedia.",
      },
      { status: 500 }
    );
  }
}

// POST: guardar o actualizar metadatos desde el administrador.
export async function POST(request: Request) {
  if (!(await verifyAdmin(request))) {
    return NextResponse.json(
      { success: false, error: "No autorizado." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();

    // Guardar metadatos de un archivo recién subido.
    if (body?.asset && typeof body.asset === "object") {
      const asset = body.asset;

      const id =
        typeof asset.id === "string" ? asset.id.trim() : "";

      const name =
        typeof asset.name === "string" ? asset.name.trim() : "";

      const publicId =
        typeof asset.public_id === "string"
          ? asset.public_id.trim()
          : "";

      const url =
        typeof asset.url === "string" ? asset.url.trim() : "";

      if (!id || !name || !publicId || !url) {
        return NextResponse.json(
          {
            success: false,
            error: "Faltan datos del archivo subido.",
          },
          { status: 400 }
        );
      }

      if (!validAlbum(asset.collection)) {
        return NextResponse.json(
          { success: false, error: "Álbum no válido." },
          { status: 400 }
        );
      }

      if (
        asset.resource_type !== "image" &&
        asset.resource_type !== "video" &&
        asset.resource_type !== "audio"
      ) {
        return NextResponse.json(
          { success: false, error: "Tipo de archivo no válido." },
          { status: 400 }
        );
      }

      const resourceType = asset.resource_type as MediaType;

      await adminDb.collection("media_metadata").doc(id).set(
        {
          name,
          original_filename:
            typeof asset.original_filename === "string"
              ? asset.original_filename
              : name,
          public_id: publicId,
          url,
          collection: asset.collection,
          resource_type: resourceType,
          cloudinary_resource_type:
            resourceType === "image" ? "image" : "video",
          format:
            typeof asset.format === "string" ? asset.format : "",
          bytes:
            typeof asset.bytes === "number" ? asset.bytes : 0,
          created_at:
            typeof asset.created_at === "string"
              ? asset.created_at
              : new Date().toISOString(),
          hidden: false,
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true }
      );

      return NextResponse.json({ success: true, id });
    }

    // Actualizar varios archivos: editar, mover u ocultar.
    if (!Array.isArray(body?.updates) || body.updates.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "No hay cambios para guardar.",
        },
        { status: 400 }
      );
    }

    if (body.updates.length > 500) {
      return NextResponse.json(
        {
          success: false,
          error: "Demasiados archivos en una sola operación.",
        },
        { status: 400 }
      );
    }

    const batch = adminDb.batch();

    for (const update of body.updates) {
      const id =
        typeof update?.id === "string" ? update.id.trim() : "";

      if (!id || id === "_init" || id.includes("/")) {
        return NextResponse.json(
          { success: false, error: "Identificador de archivo no válido." },
          { status: 400 }
        );
      }

      const changes: Record<string, any> = {
        updatedAt: FieldValue.serverTimestamp(),
      };

      if (update.name !== undefined) {
        if (
          typeof update.name !== "string" ||
          !update.name.trim()
        ) {
          return NextResponse.json(
            { success: false, error: "Nombre de archivo no válido." },
            { status: 400 }
          );
        }

        changes.name = update.name.trim();
      }

      if (update.collection !== undefined) {
        if (!validAlbum(update.collection)) {
          return NextResponse.json(
            { success: false, error: "Álbum no válido." },
            { status: 400 }
          );
        }

        changes.collection = update.collection;
      }

      if (update.hidden !== undefined) {
        if (typeof update.hidden !== "boolean") {
          return NextResponse.json(
            { success: false, error: "Estado de visibilidad no válido." },
            { status: 400 }
          );
        }

        changes.hidden = update.hidden;

        if (update.hidden) {
          changes.hiddenAt = FieldValue.serverTimestamp();
        }
      }

      batch.set(
        adminDb.collection("media_metadata").doc(id),
        changes,
        { merge: true }
      );
    }

    await batch.commit();

    return NextResponse.json({
      success: true,
      updated: body.updates.length,
    });
  } catch (error) {
    console.error("Admin media POST error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "No se pudieron guardar los metadatos.",
      },
      { status: 500 }
    );
  }
}