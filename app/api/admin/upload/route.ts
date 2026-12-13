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
  video: [
    "mp4", "mov", "webm", "m4v", "avi",
    "mkv", "mpeg", "mpg", "3gp", "ogv",
  ],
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
  } catch (error) {
    console.error("Error verificando administrador:", error);
    return false;
  }
}

export async function POST(request: Request) {
  if (!(await verifyAdmin(request))) {
    return NextResponse.json(
      {
        success: false,
        error: "No autorizado.",
      },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();

    const mediaType = body?.mediaType;
    const collection = body?.collection;
    const extension = body?.extension;

    if (
      mediaType !== "image" &&
      mediaType !== "video" &&
      mediaType !== "audio"
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Tipo de archivo no válido.",
        },
        { status: 400 }
      );
    }

    if (
      collection !== "Queen" &&
      collection !== "King" &&
      collection !== "Queen-King"
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Álbum no válido.",
        },
        { status: 400 }
      );
    }

    if (typeof extension !== "string") {
      return NextResponse.json(
        {
          success: false,
          error: "Extensión de archivo no válida.",
        },
        { status: 400 }
      );
    }

    const normalizedExtension = extension
      .toLowerCase()
      .replace(/^\./, "");

    if (!ALLOWED_FORMATS[mediaType as MediaType].includes(normalizedExtension)) {
      return NextResponse.json(
        {
          success: false,
          error: "Formato de archivo no permitido.",
        },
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

    if (!cloudName || !apiKey || !process.env.CLOUDINARY_API_SECRET) {
      throw new Error(
        "Faltan las variables de configuración de Cloudinary."
      );
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const folder: Album = collection;

    // IMPORTANTE:
    // El cliente envía únicamente timestamp y folder,
    // por eso la firma debe contener exactamente esos parámetros.
    const signature = cloudinary.utils.api_sign_request(
      {
        timestamp,
        folder,
      },
      process.env.CLOUDINARY_API_SECRET
    );

    const resourceType =
      mediaType === "image" ? "image" : "video";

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
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("Error preparando subida a Cloudinary:", error);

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