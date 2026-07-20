import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export async function GET() {
  try {
    const result = await cloudinary.search
      .expression("resource_type:video")
      .sort_by("created_at", "desc")
      .max_results(100)
      .execute();

    const videos = result.resources.map((video: any) => ({
      id: video.asset_id,
      url: video.secure_url,
      public_id: video.public_id,
    }));

    return NextResponse.json(videos);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "No se pudieron obtener los videos." },
      { status: 500 }
    );
  }
}