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
      url: image.secure_url,
      public_id: image.public_id,
    }));

    return NextResponse.json(images);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "No se pudieron obtener las imágenes." },
      { status: 500 }
    );
  }
}