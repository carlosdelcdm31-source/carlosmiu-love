
import { NextResponse } from "next/server";
import { getCloudinary } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const cloudinary = getCloudinary();

    const result = await cloudinary.search
      .expression(
        "resource_type:video AND (format:mp3 OR format:m4a OR format:wav OR format:aac OR format:ogg)"
      )
      .sort_by("created_at", "desc")
      .max_results(100)
      .execute();

    const audios = result.resources.map((item: any) => ({
      id: item.asset_id,
      url: item.secure_url,
      public_id: item.public_id,
      name: item.filename || item.public_id.split("/").pop(),
      format: item.format,
      created_at: item.created_at,
    }));

    return NextResponse.json(audios);
  } catch (error) {
    console.error("Error cargando audios:", error);
    return NextResponse.json(
      { error: "No se pudieron cargar los audios" },
      { status: 500 }
    );
  }
}
