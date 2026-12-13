
"use client";

import { useMemo, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import AdminGuard from "./AdminGuard";

type UploadState = "idle" | "uploading" | "success" | "error";

export default function AdminPage() {
  const { t } = useLanguage();

  const photoInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const [loadingPhoto, setLoadingPhoto] = useState(false);
  const [loadingVideo, setLoadingVideo] = useState(false);

  const [photoProgress, setPhotoProgress] = useState(0);
  const [videoProgress, setVideoProgress] = useState(0);

  const [photoState, setPhotoState] = useState<UploadState>("idle");
  const [videoState, setVideoState] = useState<UploadState>("idle");

  const [imageUrl, setImageUrl] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  const status = (s: UploadState) =>
    s === "uploading"
      ? "⏳"
      : s === "success"
      ? "✅"
      : s === "error"
      ? "❌"
      : "";

  async function upload(file: File, type: "image" | "video") {
    const setLoading =
      type === "image" ? setLoadingPhoto : setLoadingVideo;

    const setProgress =
      type === "image" ? setPhotoProgress : setVideoProgress;

    const setState =
      type === "image" ? setPhotoState : setVideoState;

    const setUrl =
      type === "image" ? setImageUrl : setVideoUrl;

    setLoading(true);
    setState("uploading");
    setProgress(5);

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "carlosmiu");

    let timer: ReturnType<typeof setInterval> | undefined;

    try {
      timer = setInterval(() => {
        setProgress((p) => Math.min(p + 10, 90));
      }, 250);

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/fyosvefc/${type}/upload`,
        {
          method: "POST",
          body: data,
        }
      );

      if (!res.ok) {
        throw new Error("Error al subir el archivo");
      }

      const json = await res.json();

      setUrl(json.secure_url);
      setProgress(100);
      setState("success");
    } catch (error) {
      console.error(error);
      setState("error");
      setProgress(0);

      alert(
        type === "image"
          ? t.adminImageError
          : t.adminVideoError
      );
    } finally {
      if (timer) clearInterval(timer);
      setLoading(false);
    }
  }

  const cards = useMemo(
    () => [
      {
        title: `📷 ${t.adminPhotos}`,
        btn: t.adminUploadPhoto,
        loading: loadingPhoto,
        progress: photoProgress,
        state: photoState,
        onClick: () => photoInputRef.current?.click(),
        preview: imageUrl,
        type: "image",
      },
      {
        title: `🎥 ${t.adminVideos}`,
        btn: t.adminUploadVideo,
        loading: loadingVideo,
        progress: videoProgress,
        state: videoState,
        onClick: () => videoInputRef.current?.click(),
        preview: videoUrl,
        type: "video",
      },
    ],
    [
      t,
      loadingPhoto,
      loadingVideo,
      photoProgress,
      videoProgress,
      photoState,
      videoState,
      imageUrl,
      videoUrl,
    ]
  );

  return (
    <AdminGuard>
      <main className="min-h-screen bg-gradient-to-br from-pink-100 via-white to-rose-100 p-6 md:p-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 rounded-3xl border border-white/40 bg-white/70 p-8 shadow-2xl backdrop-blur">
            <h1 className="text-4xl font-bold text-pink-600">
              {t.adminTitle}
            </h1>

            <p className="mt-2 text-gray-600">
              Carlos & Miu Love • Admin Panel
            </p>
          </div>

          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) upload(file, "image");
              e.currentTarget.value = "";
            }}
          />

          <input
            ref={videoInputRef}
            type="file"
            accept="video/*"
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) upload(file, "video");
              e.currentTarget.value = "";
            }}
          />

          <div className="grid gap-8 lg:grid-cols-2">
            {cards.map((card) => (
              <section
                key={card.type}
                className="rounded-3xl bg-white p-6 shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-semibold">
                    {card.title}
                  </h2>
                  <span>{status(card.state)}</span>
                </div>

                <button
                  onClick={card.onClick}
                  disabled={card.loading}
                  className="mt-6 w-full rounded-2xl bg-pink-500 px-6 py-4 font-semibold text-white transition hover:bg-pink-600 disabled:opacity-60"
                >
                  {card.loading
                    ? t.adminUploading
                    : card.btn}
                </button>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-pink-500 transition-all"
                    style={{ width: `${card.progress}%` }}
                  />
                </div>

                <p className="mt-2 text-sm text-gray-500">
                  {card.progress}%
                </p>

                {card.preview && card.type === "image" && (
                  <img
                    src={card.preview}
                    alt="Vista previa"
                    className="mt-6 rounded-2xl"
                  />
                )}

                {card.preview && card.type === "video" && (
                  <video
                    controls
                    playsInline
                    src={card.preview}
                    className="mt-6 w-full rounded-2xl"
                  />
                )}
              </section>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 shadow-xl">
              <h3 className="text-xl font-semibold">
                🛡️ Seguridad
              </h3>
              <p className="mt-2 text-gray-600">
                Acceso mediante las cuentas autorizadas de Carlos y Miu.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-xl">
              <h3 className="text-xl font-semibold">
                🚀 Estado
              </h3>
              <p className="mt-2 text-gray-600">
                Panel conectado con Cloudinary y Firebase.
              </p>
            </div>
          </div>
        </div>
      </main>
    </AdminGuard>
  );
}
