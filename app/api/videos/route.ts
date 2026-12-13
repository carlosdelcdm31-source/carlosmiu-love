
import { NextResponse } from "next/server";
import { getCloudinary } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

const VIDEO_FORMATS = [
  "mp4",
  "mov",
  "webm",
  "m4v",
  "avi",
  "mkv",
  "mpeg",
  "mpg",
  "flv",
  "3gp",
  "ogv",
];

export async function GET() {
  try {
    const cloudinary = getCloudinary();

    const formatExpression = VIDEO_FORMATS
      .map((format) => `format:${format}`)
      .join(" OR ");

    const result = await cloudinary.search
      .expression(
        `resource_type:video AND (${formatExpression})`
      )
      .sort_by("created_at", "desc")
      .max_results(500)
      .execute();

    const videos = result.resources.map((video: any) => {
      const publicId = String(video.public_id || "");
      const folder = publicId.split("/")[0];

      let collection = "Queen & King";

      if (folder === "Queen") {
        collection = "Queen";
      } else if (folder === "King") {
        collection = "King";
      }

      const thumbnailUrl = cloudinary.url(publicId, {
        resource_type: "video",
        format: "jpg",
        secure: true,
        transformation: [
          { start_offset: "1" },
          {
            width: 900,
            crop: "limit",
            quality: "auto",
          },
        ],
      });

      return {
        id: video.asset_id,
        public_id: publicId,
        url: video.secure_url,
        thumbnail_url: thumbnailUrl,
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
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Cloudinary Videos:", error);

    return NextResponse.json(
      { error: "No se pudieron cargar los vídeos." },
      { status: 500 }
    );
  }
}
