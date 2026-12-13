
import { NextResponse } from "next/server";
import { getCloudinary } from "@/lib/cloudinary";
import { adminAuth } from "@/lib/firebase-admin";
import { Readable } from "node:stream";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ADMIN_EMAILS = new Set([
  "carlos.del.cdm31@gmail.com",
  "0310nguyenthuy1@gmail.com",
]);

const AUDIO_FORMATS = new Set(["mp3", "m4a", "wav", "aac", "ogg"]);
const MAX_FILE_SIZE = 50 * 1024 * 1024;

async function verifyAdmin(request: Request) {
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

function uploadBuffer(
  cloudinary: ReturnType<typeof getCloudinary>,
  buffer: Buffer,
  folder: string,
  format: string
): Promise<any> {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: "video",
        folder,
        format,
        use_filename: true,
        unique_filename: true,
        overwrite: false,
      },
      (error, result) => {
        if (error || !result) {
          reject(error || new Error("Cloudinary no devolvió el archivo."));
        } else {
          resolve(result);
        }
      }
    );

    Readable.from(buffer).pipe(stream);
  });
}

export async function POST(request: Request) {
  if (!(await verifyAdmin(request))) {
    return NextResponse.json(
      { success: false, error: "No autorizado." },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const collection = formData.get("collection");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { success: false, error: "No se recibió ningún archivo." },
        { status: 400 }
      );
    }

    if (
      collection !== "Queen" &&
      collection !== "King" &&
      collection !== "Queen-King"
    ) {
      return NextResponse.json(
        { success: false, error: "El álbum seleccionado no es válido." },
        { status: 400 }
      );
    }

    const extension = file.name.split(".").pop()?.toLowerCase() || "";

    if (!AUDIO_FORMATS.has(extension)) {
      return NextResponse.json(
        {
          success: false,
          error: "Formato no compatible. Usa MP3, M4A, WAV, AAC u OGG.",
        },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          success: false,
          error: "El archivo está vacío o supera el límite de 50 MB.",
        },
        { status: 400 }
      );
    }

    const cloudinary = getCloudinary();
    const buffer = Buffer.from(await file.arrayBuffer());

    const result = await uploadBuffer(
      cloudinary,
      buffer,
      collection,
      extension
    );

    return NextResponse.json(
      {
        success: true,
        media: {
          id: result.asset_id,
          public_id: result.public_id,
          name: file.name,
          url: result.secure_url,
          resource_type: "audio",
          format: result.format,
          duration: result.duration,
          bytes: result.bytes,
          created_at: result.created_at,
          folder: result.asset_folder || collection,
          collection,
        },
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Admin audio upload error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "No se pudo subir el audio.",
      },
      { status: 500 }
    );
  }
}
