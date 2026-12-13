
import { NextResponse } from "next/server";
import { getCloudinary } from "@/lib/cloudinary";
import { adminAuth } from "@/lib/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type MediaType = "image" | "video" | "audio";
type Album = "Queen" | "King" | "Queen-King";

const ADMIN_EMAILS = new Set([
  "carlos.del.cdm31@gmail.com",
  "0310nguyenthuy1@gmail.com",
]);

const ALLOWED_FORMATS: Record<MediaType, string[]> = {
  image: ["jpg", "jpeg", "png", "webp", "gif", "avif"],
  video: ["mp4", "mov", "webm", "m4v", "avi", "mkv", "mpeg", "mpg", "3gp", "ogv"],
  audio: ["mp3", "m4a", "wav", "aac", "ogg"],
};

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

export async function POST(request: Request) {
  if (!(await verifyAdmin(request))) {
    return NextResponse.json(
      { success: false, error: "No autorizado." },
      { status: 401 }
    );
  }

  try {
    const body: unknown = await request.json();

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Datos de subida no válidos." },
        { status: 400 }
      );
    }

    const data = body as Record<string, unknown>;

    const mediaTypeValue = data.mediaType;
    const collectionValue = data.collection;
    const extensionValue = data.extension;

    if (
      mediaTypeValue !== "image" &&
      mediaTypeValue !== "video" &&
      mediaTypeValue !== "audio"
    ) {
      return NextResponse.json(
        { success: false, error: "Tipo de archivo no válido." },
        { status: 400 }
      );
    }

    const mediaType: MediaType = mediaTypeValue;

    if (
      collectionValue !== "Queen" &&
      collectionValue !== "King" &&
      collectionValue !== "Queen-King"
    ) {
      return NextResponse.json(
        { success: false, error: "El álbum seleccionado no es válido." },
        { status: 400 }
      );
    }

    if (typeof extensionValue !== "string") {
      return NextResponse.json(
        { success: false, error: "Extensión de archivo no válida." },
        { status: 400 }
      );
    }

    const extension = extensionValue.toLowerCase().replace(/^\./, "");

    if (!ALLOWED_FORMATS[mediaType].includes(extension)) {
      return NextResponse.json(
        { success: false, error: "Formato de archivo no compatible." },
        { status: 400 }
      );
    }

    const collection: Album = collectionValue;
    const cloudinary = getCloudinary();

    const cloudName =
      process.env.CLOUDINARY_CLOUD_NAME ||
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

    const apiKey =
      process.env.CLOUDINARY_API_KEY ||
      process.env.CLAVE_API_DE_CLOUDINARY;

    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!cloudName || !apiKey || !apiSecret) {
      throw new Error("Faltan las variables de configuración de Cloudinary.");
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const folder = collection;

    const resourceType = mediaType === "image" ? "image" : "video";

    const signatureParameters = {
      timestamp,
      folder,
      use_filename: true,
      unique_filename: true,
      overwrite: false,
    };

    const signature = cloudinary.utils.api_sign_request(
      signatureParameters,
      apiSecret
    );

    return NextResponse.json(
      {
        success: true,
        cloudName,
        apiKey,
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
    console.error("Admin upload signature error:", error);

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
