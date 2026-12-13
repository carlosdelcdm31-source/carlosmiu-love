
import { NextResponse } from "next/server";
import { getCloudinary } from "@/lib/cloudinary";

export async function GET() {
  try {
    const cloudinary = getCloudinary();

    const result = await cloudinary.search
      .expression("resource_type:video")
      .sort_by("created_at", "desc")
      .max_results(500)
      .execute();

    const videos = result.resources.map((video: any) => {
      const folder = String(video.public_id || "").split("/")[0];

      let collection = "Queen & King";

      if (folder === "Queen") {
        collection = "Queen";
      } else if (folder === "King") {
        collection = "King";
      } else if (folder === "Queen-King" || folder === "Queen & King") {
        collection = "Queen & King";
      }

      return {
        id: video.asset_id,
        public_id: video.public_id,
        url: video.secure_url,
        width: video.width,
        height: video.height,
        duration: video.duration,
        format: video.format,
        bytes: video.bytes,
        created_at: video.created_at,
        collection,
      };
    });

    return NextResponse.json(videos, {
      headers: {
        "Cache-Control": "public, max-age=60",
      },
    });
  } catch (error) {
    console.error("Cloudinary Videos:", error);

    return NextResponse.json(
      { error: "No se pudieron cargar los videos." },
      { status: 500 }
    );
  }
}
