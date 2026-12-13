
import { NextResponse } from "next/server";
import { getCloudinary } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const cloudinary = getCloudinary();

    const [imageResult, videoResult] = await Promise.all([
      cloudinary.search
        .expression("resource_type:image")
        .sort_by("created_at", "desc")
        .max_results(500)
        .execute(),

      cloudinary.search
        .expression("resource_type:video")
        .sort_by("created_at", "desc")
        .max_results(500)
        .execute(),
    ]);

    const images = imageResult.resources.map((item: any) => ({
      id: item.asset_id,
      public_id: item.public_id,
      url: item.secure_url,
      resource_type: "image",
      format: item.format,
      width: item.width,
      height: item.height,
      bytes: item.bytes,
      created_at: item.created_at,
      folder: item.asset_folder || "",
    }));

    const videos = videoResult.resources.map((item: any) => ({
      id: item.asset_id,
      public_id: item.public_id,
      url: item.secure_url,
      resource_type: "video",
      format: item.format,
      width: item.width,
      height: item.height,
      duration: item.duration,
      bytes: item.bytes,
      created_at: item.created_at,
      folder: item.asset_folder || "",
    }));

    const media = [...images, ...videos].sort(
      (a, b) =>
        new Date(b.created_at).getTime() -
        new Date(a.created_at).getTime()
    );

    return NextResponse.json(
      {
        success: true,
        total: media.length,
        images: images.length,
        videos: videos.length,
        media,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Admin media error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "No se pudo cargar la biblioteca multimedia.",
      },
      { status: 500 }
    );
  }
}
