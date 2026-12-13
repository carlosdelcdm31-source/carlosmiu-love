
import { NextResponse } from "next/server";
import { getCloudinary } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

const AUDIO_FORMATS = ["mp3", "m4a", "wav", "aac", "ogg"];

export async function GET() {
  try {
    const cloudinary = getCloudinary();

    const results = await Promise.all(
      AUDIO_FORMATS.map((format) =>
        cloudinary.search
          .expression(
            `resource_type:video AND format:${format}`
          )
          .sort_by("created_at", "desc")
          .max_results(100)
          .execute()
      )
    );

    const audioMap = new Map();

    for (const result of results) {
      for (const item of result.resources) {
        audioMap.set(item.asset_id, {
          id: item.asset_id,
          url: item.secure_url,
          public_id: item.public_id,
          name: item.filename || item.public_id.split("/").pop(),
          format: item.format,
          created_at: item.created_at,
        });
      }
    }

    const audios = Array.from(audioMap.values()).sort(
      (a, b) =>
        new Date(b.created_at).getTime() -
        new Date(a.created_at).getTime()
    );

    return NextResponse.json(audios, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Error cargando audios:", error);

    return NextResponse.json(
      { error: "No se pudieron cargar los audios" },
      { status: 500 }
    );
  }
}
