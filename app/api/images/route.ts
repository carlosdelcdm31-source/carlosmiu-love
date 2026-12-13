
import { NextResponse } from "next/server";
import { getCloudinary } from "@/lib/cloudinary";

export async function GET() {
  try {
    const cloudinary = getCloudinary();

    const result = await cloudinary.search
      .expression("resource_type:image")
      .sort_by("created_at", "desc")
      .max_results(500)
      .execute();

    const images = result.resources.map((image: any) => {
      const folder = String(image.public_id || "").split("/")[0];

      let collection = "Queen & King";

      if (folder === "Queen") {
        collection = "Queen";
      } else if (folder === "King") {
        collection = "King";
      } else if (folder === "Queen-King" || folder === "Queen & King") {
        collection = "Queen & King";
      }

      return {
        id: image.asset_id,
        public_id: image.public_id,
        url: image.secure_url,
        width: image.width,
        height: image.height,
        format: image.format,
        bytes: image.bytes,
        created_at: image.created_at,
        collection,
      };
    });

    return NextResponse.json(images, {
      headers: {
        "Cache-Control": "public, max-age=60",
      },
    });
  } catch (error) {
    console.error("Cloudinary Images:", error);

    return NextResponse.json(
      { error: "No se pudieron cargar las imágenes." },
      { status: 500 }
    );
  }
}
