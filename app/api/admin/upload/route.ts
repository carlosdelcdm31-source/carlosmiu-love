
import { NextResponse } from "next/server";
import { getCloudinary } from "@/lib/cloudinary";
import { adminAuth } from "@/lib/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ADMIN_EMAILS = new Set([
  "carlos.del.cdm31@gmail.com",
  "0310nguyenthuy1@gmail.com",
]);

const ALLOWED_FORMATS = {
  image: ["jpg", "jpeg", "png", "webp", "gif", "avif"],
  video: ["mp4", "mov", "webm", "m4v", "avi", "mkv", "mpeg", "mpg", "3gp", "ogv"],
  audio: ["mp3", "m4a", "wav", "aac", "ogg"],
};

const COLLECTIONS = ["Queen", "King", "Queen-King"];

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

export async function POST(request: Request) {
  if (!(await verifyAdmin(request))) {
    return NextResponse.json(
      { success: false, error: "No autorizado." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();

    const collection = body.collection;
    const mediaType = body.mediaType;
    const extension = String(body.extension || "").toLowerCase();

    if (!COLLECTIONS.includes(collection)) {
      return NextResponse.json(
        { success: false, error: "El álbum seleccionado no es válido." },
        { status: 400 }
      );
    }

    if (
      mediaType !== "image" &&
      mediaType !== "video" &&
      mediaType !== "audio"
    ) {
      return NextResponse.json(
        { success: false, error: "Tipo de archivo no válido." },
        { status: 400 }
      );
    }

    if (!ALLOWED_FORMATS[mediaType].includes(extension)) {
      return NextResponse.json(
        { success: false, error: "Formato de archivo no compatible." },
        { status: 400 }
      );
    }

    const cloudinary = getCloudinary();
    const config = cloudinary.config();

    if (!config.cloud_name || !config.api_key || !config.api_secret) {
      throw new Error("Faltan las credenciales de Cloudinary.");
    }

    const timestamp = Math.floor(Date.now() / 1000);

    const folder = collection;

    const parameters = {
      folder,
      timestamp,
      use_filename: true,
      unique_filename: true,
      overwrite: false,
    };

    const signature = cloudinary.utils.api_sign_request(
      parameters,
      config.api_secret
    );

    // Cloudinary utiliza resource_type "video" también para archivos de audio.
    const resourceType = mediaType === "image" ? "image" : "video";

    return NextResponse.json(
      {
        success: true,
        apiKey: config.api_key,
        cloudName: config.cloud_name,
        timestamp,
        folder,
        signature,
        resourceType,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Cloudinary signature error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "No se pudo preparar la subida.",
      },
      { status: 500 }
    );
  }
}
