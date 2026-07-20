"use client";

import { useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function AdminPage() {
  const { t } = useLanguage();

  const photoInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const [loadingPhoto, setLoadingPhoto] = useState(false);
  const [loadingVideo, setLoadingVideo] = useState(false);

  const [imageUrl, setImageUrl] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  async function uploadImage(file: File) {
    setLoadingPhoto(true);

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "carlosmiu");

    try {
      const res = await fetch(
        "https://api.cloudinary.com/v1_1/fyosvefc/image/upload",
        {
          method: "POST",
          body: data,
        }
      );

      const json = await res.json();
      setImageUrl(json.secure_url);

      alert(t.adminImageUploaded);
    } catch (err) {
      console.error(err);
      alert(t.adminImageError);
    }

    setLoadingPhoto(false);
  }

  async function uploadVideo(file: File) {
    setLoadingVideo(true);

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "carlosmiu");

    try {
      const res = await fetch(
        "https://api.cloudinary.com/v1_1/fyosvefc/video/upload",
        {
          method: "POST",
          body: data,
        }
      );

      const json = await res.json();
      setVideoUrl(json.secure_url);

      alert(t.adminVideoUploaded);
    } catch (err) {
      console.error(err);
      alert(t.adminVideoError);
    }

    setLoadingVideo(false);
  }

  return (
    <main className="min-h-screen bg-pink-50 p-10">
      <h1 className="text-4xl font-bold text-pink-600 mb-8">
        {t.adminTitle}
      </h1>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold">
            📷 {t.adminPhotos}
          </h2>

          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) uploadImage(file);
            }}
          />

          <button
            onClick={() => photoInputRef.current?.click()}
            className="mt-4 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-xl"
          >
            {loadingPhoto ? t.adminUploading : t.adminUploadPhoto}
          </button>

          {imageUrl && (
            <img
              src={imageUrl}
              className="mt-6 rounded-xl"
              alt=""
            />
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold">
            🎥 {t.adminVideos}
          </h2>

          <input
            ref={videoInputRef}
            type="file"
            accept="video/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) uploadVideo(file);
            }}
          />

          <button
            onClick={() => videoInputRef.current?.click()}
            className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl"
          >
            {loadingVideo ? t.adminUploading : t.adminUploadVideo}
          </button>

          {videoUrl && (
            <video
              controls
              className="mt-6 rounded-xl w-full"
              src={videoUrl}
            />
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold">
            💌 {t.adminLetter}
          </h2>

          <p className="text-gray-600 mt-2">
            {t.adminComingSoon}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold">
            ⏳ {t.adminCounter}
          </h2>

          <p className="text-gray-600 mt-2">
            {t.adminComingSoon}
          </p>
        </div>
      </div>
    </main>
  );
}