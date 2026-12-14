
import { NextResponse } from "next/server";
import { getCloudinary } from "@/lib/cloudinary";
import { adminAuth } from "@/lib/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type MediaType = "image" | "video" | "audio";

const ADMIN_EMAILS = new Set([
  "carlos.del.cdm31@gmail.com",
  "0310nguyenthuy1@gmail.com",
]);

const ALLOWED_FORMATS: Record<MediaType, string[]> = {
  image: ["jpg", "jpeg", "png", "webp", "gif", "avif"],
  video: ["mp4", "mov", "webm", "m4v", "avi", "mkv", "mpeg", "mpg", "3gp", "ogv"],
  audio: ["mp3", "m4a", "wav", "aac", "ogg"],
};

export async function POST(request: Request) {
  try {
    const authorization = request.headers.get("authorization") || "";
    const match = authorization.match(/^Bearer\s+(.+)$/i);

    if (!match) {
      return NextResponse.json(
        { success: false, error: "No autorizado." },
        { status: 401 }
      );
    }

    const decoded = await adminAuth.verifyIdToken(match[1]);
    const email = decoded.email?.trim().toLowerCase() || "";

    if (!ADMIN_EMAILS.has(email)) {
      return NextResponse.json(
        { success: false, error: "No autorizado." },
        { status: 403 }
      );
    }

    const body: unknown = await request.json();

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Datos no válidos." },
        { status: 400 }
      );
    }

    const data = body as Record<string, unknown>;
    const rawMediaType = data.mediaType;
    const collection = data.collection;
    const extension = data.extension;

    if (
      rawMediaType !== "image" &&
      rawMediaType !== "video" &&
      rawMediaType !== "audio"
    ) {
      return NextResponse.json(
        { success: false, error: "Tipo de archivo no válido." },
        { status: 400 }
      );
    }

    const mediaType: MediaType = rawMediaType;

    if (
      collection !== "Queen" &&
      collection !== "King" &&
      collection !== "Queen-King"
    ) {
      return NextResponse.json(
        { success: false, error: "Álbum no válido." },
        { status: 400 }
      );
    }

    if (typeof extension !== "string") {
      return NextResponse.json(
        { success: false, error: "Extensión no válida." },
        { status: 400 }
      );
    }

    const normalizedExtension = extension
      .toLowerCase()
      .replace(/^\./, "");

    if (!ALLOWED_FORMATS[mediaType].includes(normalizedExtension)) {
      return NextResponse.json(
        { success: false, error: "Formato no permitido." },
        { status: 400 }
      );
    }

    const cloudinary = getCloudinary();

    const cloudName =
      process.env.CLOUDINARY_CLOUD_NAME ||
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

    const apiKey =
      process.env.CLOUDINARY_API_KEY ||
      process.env.CLAVE_API_DE_CLOUDINARY;

    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!cloudName || !apiKey || !apiSecret) {
      throw new Error("Falta la configuración de Cloudinary.");
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const folder = collection;

    const signature = cloudinary.utils.api_sign_request(
      { timestamp, folder },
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
        resourceType: mediaType === "image" ? "image" : "video",
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("Upload signature error:", error);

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
