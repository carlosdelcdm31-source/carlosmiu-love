
"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import {
  LayoutDashboard,
  Image as ImageIcon,
  Video,
  ShieldCheck,
  CloudUpload,
  LogOut,
  Heart,
  Crown,
  UserRound,
  Users,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { auth } from "@/lib/firebase";
import { useLanguage } from "../context/LanguageContext";
import AdminGuard from "./AdminGuard";

type UploadState = "idle" | "uploading" | "success" | "error";

export default function AdminPage() {
  const { t } = useLanguage();
  const router = useRouter();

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
  const [loggingOut, setLoggingOut] = useState(false);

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
        setProgress((p) => Math.min(p + 8, 90));
      }, 300);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/fyosvefc/${type}/upload`,
        {
          method: "POST",
          body: data,
        }
      );

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      const result = await response.json();

      setUrl(result.secure_url);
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

  async function handleLogout() {
    setLoggingOut(true);

    try {
      await signOut(auth);
      router.replace("/admin/login");
    } catch (error) {
      console.error(error);
      setLoggingOut(false);
    }
  }

  const account = auth.currentUser?.email || "Cuenta autorizada";

  function UploadCard({
    title,
    description,
    icon,
    loading,
    progress,
    state,
    onClick,
    preview,
    type,
  }: {
    title: string;
    description: string;
    icon: React.ReactNode;
    loading: boolean;
    progress: number;
    state: UploadState;
    onClick: () => void;
    preview: string;
    type: "image" | "video";
  }) {
    return (
      <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#151525] shadow-2xl">
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-500/15 text-pink-400">
                {icon}
              </div>

              <h3 className="text-xl font-bold text-white">
                {title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-400">
                {description}
              </p>
            </div>

            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300">
              {loading ? "Subiendo" : state === "success" ? "Completado" : state === "error" ? "Error" : "Disponible"}
            </span>
          </div>

          <button
            onClick={onClick}
            disabled={loading}
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 px-5 py-4 font-bold text-white shadow-lg shadow-pink-900/20 transition hover:brightness-110 disabled:opacity-50"
          >
            <CloudUpload size={21} />
            {loading ? "Subiendo archivo..." : `Seleccionar ${type === "image" ? "fotografía" : "vídeo"}`}
          </button>

          {(loading || progress > 0) && (
            <div className="mt-5">
              <div className="mb-2 flex justify-between text-xs text-gray-400">
                <span>Progreso de subida</span>
                <span>{progress}%</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-pink-500 to-rose-400 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {state === "success" && (
            <p className="mt-4 flex items-center gap-2 text-sm text-green-400">
              <CheckCircle2 size={17} />
              Archivo subido correctamente.
            </p>
          )}

          {state === "error" && (
            <p className="mt-4 flex items-center gap-2 text-sm text-red-400">
              <AlertCircle size={17} />
              No se pudo completar la subida.
            </p>
          )}

          {preview && type === "image" && (
            <img
              src={preview}
              alt="Vista previa"
              className="mt-6 max-h-72 w-full rounded-2xl object-cover"
            />
          )}

          {preview && type === "video" && (
            <video
              controls
              playsInline
              src={preview}
              className="mt-6 max-h-72 w-full rounded-2xl bg-black"
            />
          )}
        </div>
      </section>
    );
  }

  return (
    <AdminGuard>
      <main className="min-h-screen bg-[#090914] text-white">
        <div className="flex min-h-screen">
          {/* MENÚ LATERAL */}
          <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-[#10101e] p-7 lg:flex lg:flex-col">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-500 text-white">
                <Heart size={25} fill="white" />
              </div>

              <div>
                <h2 className="font-bold">Carlos & Miu</h2>
                <p className="text-xs text-gray-500">LOVE ADMINISTRATION</p>
              </div>
            </div>

            <div className="mt-12">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                Principal
              </p>

              <div className="flex items-center gap-3 rounded-xl bg-pink-500/15 px-4 py-4 text-pink-400">
                <LayoutDashboard size={20} />
                <span className="font-semibold">Dashboard</span>
              </div>
            </div>

            <div className="mt-10">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                Colecciones
              </p>

              <div className="space-y-4 text-gray-400">
                <div className="flex items-center gap-3">
                  <Crown size={19} />
                  Queen
                </div>
                <div className="flex items-center gap-3">
                  <UserRound size={19} />
                  King
                </div>
                <div className="flex items-center gap-3">
                  <Users size={19} />
                  Queen & King
                </div>
              </div>
            </div>

            <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-pink-400">
                <ShieldCheck size={19} />
                <span className="text-sm font-semibold">Acceso privado</span>
              </div>
              <p className="mt-2 break-all text-xs text-gray-500">
                {account}
              </p>
            </div>
          </aside>

          {/* CONTENIDO PRINCIPAL */}
          <div className="min-w-0 flex-1">
            <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-5 sm:px-9">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-400">
                  Carlos & Miu Love
                </p>
                <h1 className="mt-1 text-xl font-bold sm:text-2xl">
                  Panel de administración
                </h1>
              </div>

              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-300 transition hover:border-pink-500/50 hover:text-white disabled:opacity-50"
              >
                <LogOut size={18} />
                {loggingOut ? "Saliendo..." : "Cerrar sesión"}
              </button>
            </header>

            <div className="mx-auto max-w-7xl p-5 sm:p-9">
              {/* BIENVENIDA */}
              <section className="relative overflow-hidden rounded-3xl border border-pink-400/20 bg-gradient-to-br from-[#29152e] via-[#20172e] to-[#111323] p-7 shadow-2xl sm:p-10">
                <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-pink-500/20 blur-3xl" />

                <div className="relative">
                  <span className="text-sm font-semibold uppercase tracking-[0.2em] text-pink-300">
                    Espacio privado
                  </span>

                  <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight sm:text-5xl">
                    Nuestros recuerdos,
                    <span className="block text-pink-400">
                      nuestra historia. ❤️
                    </span>
                  </h2>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
                    Bienvenido al centro de administración de Carlos & Miu Love.
                    Aquí puedes guardar nuevas fotografías y vídeos de vuestra historia.
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm text-gray-300">
                    <ShieldCheck size={18} className="text-green-400" />
                    Sesión iniciada: {account}
                  </div>
                </div>
              </section>

              {/* ESTADÍSTICAS */}
              <section className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#151525] p-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-pink-500/15 p-3 text-pink-400">
                      <ImageIcon size={23} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Gestión de fotografías</p>
                      <p className="mt-1 font-bold text-white">Galería de recuerdos</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#151525] p-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-purple-500/15 p-3 text-purple-400">
                      <Video size={23} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Gestión de vídeos</p>
                      <p className="mt-1 font-bold text-white">Momentos especiales</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* SUBIDAS */}
              <section className="mt-10">
                <div className="mb-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-400">
                    Biblioteca multimedia
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">
                    Gestionar contenido
                  </h2>
                  <p className="mt-2 text-sm text-gray-400">
                    Selecciona el tipo de archivo que deseas guardar.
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

                <div className="grid gap-6 xl:grid-cols-2">
                  <UploadCard
                    title="Fotografías"
                    description="Guarda imágenes de vuestros viajes, celebraciones y recuerdos."
                    icon={<ImageIcon size={27} />}
                    loading={loadingPhoto}
                    progress={photoProgress}
                    state={photoState}
                    onClick={() => photoInputRef.current?.click()}
                    preview={imageUrl}
                    type="image"
                  />

                  <UploadCard
                    title="Vídeos"
                    description="Conserva vuestros vídeos y momentos especiales en la colección."
                    icon={<Video size={27} />}
                    loading={loadingVideo}
                    progress={videoProgress}
                    state={videoState}
                    onClick={() => videoInputRef.current?.click()}
                    preview={videoUrl}
                    type="video"
                  />
                </div>
              </section>

              {/* COLECCIONES */}
              <section className="mt-10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-400">
                  Nuestras colecciones
                </p>

                <h2 className="mt-2 text-2xl font-bold">
                  Queen, King & Queen
                </h2>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-pink-400/20 bg-[#151525] p-5">
                    <Crown className="text-pink-400" size={27} />
                    <h3 className="mt-4 font-bold">Queen</h3>
                    <p className="mt-1 text-sm text-gray-400">Colección de Miu</p>
                  </div>

                  <div className="rounded-2xl border border-blue-400/20 bg-[#151525] p-5">
                    <UserRound className="text-blue-400" size={27} />
                    <h3 className="mt-4 font-bold">King</h3>
                    <p className="mt-1 text-sm text-gray-400">Colección de Carlos</p>
                  </div>

                  <div className="rounded-2xl border border-purple-400/20 bg-[#151525] p-5">
                    <Heart className="text-purple-400" size={27} />
                    <h3 className="mt-4 font-bold">Queen & King</h3>
                    <p className="mt-1 text-sm text-gray-400">Nuestra colección juntos</p>
                  </div>
                </div>
              </section>

              {/* PIE */}
              <footer className="mt-12 border-t border-white/10 py-7 text-center">
                <div className="flex items-center justify-center gap-2 text-pink-400">
                  <Heart size={17} fill="currentColor" />
                  <span className="text-sm font-semibold">
                    Carlos & Miu Love
                  </span>
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  Un lugar para guardar nuestra historia.
                </p>
              </footer>
            </div>
          </div>
        </div>
      </main>
    </AdminGuard>
  );
}
