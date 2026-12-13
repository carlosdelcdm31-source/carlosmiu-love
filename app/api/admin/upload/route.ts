
import { NextResponse } from "next/server";
import { getCloudinary } from "@/lib/cloudinary";
import { adminAuth } from "@/lib/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ADMIN_EMAILS = new Set([
  "carlos.del.cdm31@gmail.com",
  "0310nguyenthuy1@gmail.com",
]);

const ALLOWED_FORMATS: Record<string, Set<string>> = {
  image: new Set(["jpg", "jpeg", "png", "webp", "gif", "avif"]),
  video: new Set([
    "mp4", "mov", "webm", "m4v", "avi",
    "mkv", "mpeg", "mpg", "3gp", "ogv",
  ]),
  audio: new Set(["mp3", "m4a", "wav", "aac", "ogg"]),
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
    console.error("Admin token verification error:", error);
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

    const collection = body?.collection;
    const mediaType = body?.mediaType;
    const extension = String(body?.extension || "").toLowerCase();

    if (!["Queen", "King", "Queen-King"].includes(collection)) {
      return NextResponse.json(
        {
          success: false,
          error: "El álbum seleccionado no es válido.",
        },
        { status: 400 }
      );
    }

    if (
      typeof mediaType !== "string" ||
      !["image", "video", "audio"].includes(mediaType)
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "El tipo de archivo no es válido.",
        },
        { status: 400 }
      );
    }

    if (!ALLOWED_FORMATS[mediaType].has(extension)) {
      return NextResponse.json(
        {
          success: false,
          error: "Formato de archivo no compatible.",
        },
        { status: 400 }
      );
    }

    const cloudinary = getCloudinary();
    const config = cloudinary.config();

    const apiKey =
      process.env.CLOUDINARY_API_KEY ||
      process.env.CLAVE_API_DE_CLOUDINARY;

    const apiSecret = process.env.CLOUDINARY_API_SECRET;
    const cloudName = config.cloud_name;

    if (!cloudName || !apiKey || !apiSecret) {
      throw new Error(
        "Faltan las variables de entorno de Cloudinary en Vercel."
      );
    }

    const timestamp = Math.floor(Date.now() / 1000);

    const paramsToSign = {
      folder: collection,
      timestamp,
      use_filename: true,
      unique_filename: true,
      overwrite: false,
    };

    const signature = cloudinary.utils.api_sign_request(
      paramsToSign,
      apiSecret
    );

    return NextResponse.json(
      {
        success: true,
        cloudName,
        apiKey,
        timestamp,
        folder: collection,
        resourceType: mediaType === "image" ? "image" : "video",
        signature,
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
