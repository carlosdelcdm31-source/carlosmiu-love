import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export async function GET() {
  try {
    const result = await cloudinary.search
      .expression("resource_type:image")
      .sort_by("created_at", "desc")
      .max_results(100)
      .execute();

    const images = result.resources.map((image: any) => ({
      id: image.asset_id,
      public_id: image.public_id,

      url: image.secure_url,

      width: image.width,
      height: image.height,
      format: image.format,
      bytes: image.bytes,

      created_at: image.created_at,

      // Preparado para la FASE 7
      title: "",
      place: "",
      date: "",
      description: "",
    }));

    return NextResponse.json(images, {
      headers: {
        "Cache-Control": "public, max-age=60",
      },
    });
  } catch (error) {
    console.error("Cloudinary Images:", error);

    return NextResponse.json(
      {
        error: "No se pudieron cargar las imágenes.",
      },
      {
        status: 500,
      }
    );
  }
}