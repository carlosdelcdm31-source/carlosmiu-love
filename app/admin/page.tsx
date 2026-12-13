
"use client";

import { useRef, useState, type ReactNode } from "react";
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
  Globe,
  FolderOpen,
} from "lucide-react";

import { auth } from "@/lib/firebase";
import { useLanguage } from "../context/LanguageContext";
import AdminGuard from "./AdminGuard";

type Language = "es" | "vi" | "en";
type Collection = "Queen" | "King" | "Queen-King";
type UploadState = "idle" | "uploading" | "success" | "error";

const translations = {
  es: {
    dashboard: "Panel de administración",
    welcome: "Nuestros recuerdos, nuestra historia. ❤️",
    description: "Bienvenido al centro de administración de Carlos & Miu Love.",
    session: "Sesión iniciada",
    logout: "Cerrar sesión",
    loggingOut: "Saliendo...",
    collections: "Nuestras colecciones",
    queen: "Queen",
    king: "King",
    couple: "Queen & King",
    queenDesc: "Colección de Miu",
    kingDesc: "Colección de Carlos",
    coupleDesc: "Nuestra colección juntos",
    library: "Biblioteca multimedia",
    manage: "Gestionar contenido",
    choose: "Selecciona dónde quieres guardar tus archivos.",
    destination: "Guardar en esta colección",
    photos: "Fotografías",
    videos: "Vídeos",
    photoDesc: "Guarda imágenes de viajes, celebraciones y recuerdos.",
    videoDesc: "Conserva vuestros vídeos y momentos especiales.",
    selectPhoto: "Seleccionar fotografías",
    selectVideo: "Seleccionar vídeos",
    uploading: "Subiendo archivos...",
    available: "Disponible",
    completed: "Completado",
    progress: "Progreso de subida",
    success: "Archivo(s) subido(s) correctamente.",
    error: "No se pudo completar la subida.",
    imageError: "Error al subir las fotografías. Comprueba Cloudinary.",
    videoError: "Error al subir los vídeos. Comprueba Cloudinary.",
    private: "Acceso privado",
    space: "Espacio privado",
    footer: "Un lugar para guardar nuestra historia.",
    language: "Idioma",
    files: "archivo(s)",
  },
  vi: {
    dashboard: "Bảng quản trị",
    welcome: "Những kỷ niệm, câu chuyện của chúng ta. ❤️",
    description: "Chào mừng đến với trung tâm quản trị Carlos & Miu Love.",
    session: "Đã đăng nhập",
    logout: "Đăng xuất",
    loggingOut: "Đang đăng xuất...",
    collections: "Bộ sưu tập",
    queen: "Queen",
    king: "King",
    couple: "Queen & King",
    queenDesc: "Bộ sưu tập của Miu",
    kingDesc: "Bộ sưu tập của Carlos",
    coupleDesc: "Bộ sưu tập chung của chúng ta",
    library: "Thư viện đa phương tiện",
    manage: "Quản lý nội dung",
    choose: "Chọn nơi bạn muốn lưu tệp.",
    destination: "Lưu vào bộ sưu tập",
    photos: "Hình ảnh",
    videos: "Video",
    photoDesc: "Lưu hình ảnh chuyến đi, lễ kỷ niệm và kỷ niệm.",
    videoDesc: "Lưu giữ video và những khoảnh khắc đặc biệt.",
    selectPhoto: "Chọn hình ảnh",
    selectVideo: "Chọn video",
    uploading: "Đang tải tệp lên...",
    available: "Sẵn sàng",
    completed: "Hoàn tất",
    progress: "Tiến trình tải lên",
    success: "Tải tệp lên thành công.",
    error: "Không thể tải tệp lên.",
    imageError: "Lỗi tải hình ảnh. Hãy kiểm tra Cloudinary.",
    videoError: "Lỗi tải video. Hãy kiểm tra Cloudinary.",
    private: "Truy cập riêng tư",
    space: "Không gian riêng tư",
    footer: "Nơi lưu giữ câu chuyện của chúng ta.",
    language: "Ngôn ngữ",
    files: "tệp",
  },
  en: {
    dashboard: "Administration panel",
    welcome: "Our memories, our story. ❤️",
    description: "Welcome to the Carlos & Miu Love administration center.",
    session: "Signed in",
    logout: "Sign out",
    loggingOut: "Signing out...",
    collections: "Our collections",
    queen: "Queen",
    king: "King",
    couple: "Queen & King",
    queenDesc: "Miu's collection",
    kingDesc: "Carlos's collection",
    coupleDesc: "Our collection together",
    library: "Media library",
    manage: "Manage content",
    choose: "Choose where you want to save your files.",
    destination: "Save to this collection",
    photos: "Photos",
    videos: "Videos",
    photoDesc: "Save pictures from trips, celebrations and memories.",
    videoDesc: "Keep your videos and special moments.",
    selectPhoto: "Select photos",
    selectVideo: "Select videos",
    uploading: "Uploading files...",
    available: "Available",
    completed: "Completed",
    progress: "Upload progress",
    success: "File(s) uploaded successfully.",
    error: "The upload could not be completed.",
    imageError: "Photo upload failed. Check Cloudinary.",
    videoError: "Video upload failed. Check Cloudinary.",
    private: "Private access",
    space: "Private space",
    footer: "A place to keep our story.",
    language: "Language",
    files: "file(s)",
  },
};

export default function AdminPage() {
  const { language, setLanguage } = useLanguage();
  const router = useRouter();

  const t = translations[language as Language] || translations.es;

  const photoInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const [collection, setCollection] = useState<Collection>("Queen-King");
  const [loadingPhoto, setLoadingPhoto] = useState(false);
  const [loadingVideo, setLoadingVideo] = useState(false);
  const [photoProgress, setPhotoProgress] = useState(0);
  const [videoProgress, setVideoProgress] = useState(0);
  const [photoState, setPhotoState] = useState<UploadState>("idle");
  const [videoState, setVideoState] = useState<UploadState>("idle");
  const [imageUrl, setImageUrl] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");

  const account = auth.currentUser?.email || "Cuenta autorizada";

  const collectionFolder = {
    Queen: "Queen",
    King: "King",
    "Queen-King": "Queen-King",
  }[collection];

  async function uploadFiles(
    files: FileList | null,
    type: "image" | "video"
  ) {
    if (!files || files.length === 0) return;

    const selectedFiles = Array.from(files);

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
    setProgress(0);
    setUploadMessage("");

    try {
      for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i];
        const data = new FormData();

        data.append("file", file);
        data.append("upload_preset", "carlosmiu");
        data.append("folder", collectionFolder);

        const response = await fetch(
          `https://api.cloudinary.com/v1_1/fyosvefc/${type}/upload`,
          {
            method: "POST",
            body: data,
          }
        );

        if (!response.ok) {
          const details = await response.text();
          console.error("Cloudinary error:", details);
          throw new Error("Upload failed");
        }

        const result = await response.json();
        setUrl(result.secure_url);

        setProgress(
          Math.round(((i + 1) / selectedFiles.length) * 100)
        );
      }

      setState("success");
      setUploadMessage(
        `${selectedFiles.length} ${t.files}: ${t.success}`
      );
    } catch (error) {
      console.error(error);
      setState("error");
      setProgress(0);
      setUploadMessage(
        type === "image" ? t.imageError : t.videoError
      );
    } finally {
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
    icon: ReactNode;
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

              <h3 className="text-xl font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-400">
                {description}
              </p>
            </div>

            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300">
              {loading
                ? t.uploading
                : state === "success"
                ? t.completed
                : t.available}
            </span>
          </div>

          <button
            onClick={onClick}
            disabled={loading}
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 px-5 py-4 font-bold text-white shadow-lg transition hover:brightness-110 disabled:opacity-50"
          >
            <CloudUpload size={21} />
            {loading
              ? t.uploading
              : type === "image"
              ? t.selectPhoto
              : t.selectVideo}
          </button>

          {(loading || progress > 0) && (
            <div className="mt-5">
              <div className="mb-2 flex justify-between text-xs text-gray-400">
                <span>{t.progress}</span>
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
              {t.success}
            </p>
          )}

          {state === "error" && (
            <p className="mt-4 flex items-center gap-2 text-sm text-red-400">
              <AlertCircle size={17} />
              {t.error}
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
                <span className="font-semibold">{t.dashboard}</span>
              </div>
            </div>

            <div className="mt-10">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                {t.collections}
              </p>
              <div className="space-y-4 text-gray-400">
                <div className="flex items-center gap-3">
                  <Crown size={19} /> Queen
                </div>
                <div className="flex items-center gap-3">
                  <UserRound size={19} /> King
                </div>
                <div className="flex items-center gap-3">
                  <Users size={19} /> Queen & King
                </div>
              </div>
            </div>

            <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-pink-400">
                <ShieldCheck size={19} />
                <span className="text-sm font-semibold">{t.private}</span>
              </div>
              <p className="mt-2 break-all text-xs text-gray-500">{account}</p>
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-5 sm:px-9">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-400">
                  Carlos & Miu Love
                </p>
                <h1 className="mt-1 text-xl font-bold sm:text-2xl">
                  {t.dashboard}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                  <Globe size={17} className="text-pink-400" />
                  <span className="text-xs text-gray-400">{t.language}</span>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as Language)}
                    className="bg-transparent text-sm text-white outline-none"
                    aria-label={t.language}
                  >
                    <option className="bg-[#151525]" value="es">🇪🇸 ES</option>
                    <option className="bg-[#151525]" value="vi">🇻🇳 VI</option>
                    <option className="bg-[#151525]" value="en">🇬🇧 EN</option>
                  </select>
                </div>

                <button
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-300 transition hover:border-pink-500/50 hover:text-white disabled:opacity-50"
                >
                  <LogOut size={18} />
                  {loggingOut ? t.loggingOut : t.logout}
                </button>
              </div>
            </header>

            <div className="mx-auto max-w-7xl p-5 sm:p-9">
              <section className="relative overflow-hidden rounded-3xl border border-pink-400/20 bg-gradient-to-br from-[#29152e] via-[#20172e] to-[#111323] p-7 shadow-2xl sm:p-10">
                <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-pink-500/20 blur-3xl" />
                <div className="relative">
                  <span className="text-sm font-semibold uppercase tracking-[0.2em] text-pink-300">
                    {t.space}
                  </span>
                  <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight sm:text-5xl">
                    {t.welcome}
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
                    {t.description}
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm text-gray-300">
                    <ShieldCheck size={18} className="text-green-400" />
                    {t.session}: {account}
                  </div>
                </div>
              </section>

              <section className="mt-10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-400">
                  {t.collections}
                </p>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <button
                    onClick={() => setCollection("Queen")}
                    className={`rounded-2xl border p-5 text-left transition ${
                      collection === "Queen"
                        ? "border-pink-400 bg-pink-500/15"
                        : "border-white/10 bg-[#151525]"
                    }`}
                  >
                    <Crown className="text-pink-400" size={27} />
                    <h3 className="mt-4 font-bold">Queen</h3>
                    <p className="mt-1 text-sm text-gray-400">{t.queenDesc}</p>
                  </button>

                  <button
                    onClick={() => setCollection("King")}
                    className={`rounded-2xl border p-5 text-left transition ${
                      collection === "King"
                        ? "border-blue-400 bg-blue-500/15"
                        : "border-white/10 bg-[#151525]"
                    }`}
                  >
                    <UserRound className="text-blue-400" size={27} />
                    <h3 className="mt-4 font-bold">King</h3>
                    <p className="mt-1 text-sm text-gray-400">{t.kingDesc}</p>
                  </button>

                  <button
                    onClick={() => setCollection("Queen-King")}
                    className={`rounded-2xl border p-5 text-left transition ${
                      collection === "Queen-King"
                        ? "border-purple-400 bg-purple-500/15"
                        : "border-white/10 bg-[#151525]"
                    }`}
                  >
                    <Heart className="text-purple-400" size={27} />
                    <h3 className="mt-4 font-bold">Queen & King</h3>
                    <p className="mt-1 text-sm text-gray-400">{t.coupleDesc}</p>
                  </button>
                </div>
              </section>

              <section className="mt-10">
                <div className="mb-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-400">
                    {t.library}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">{t.manage}</h2>
                  <p className="mt-2 text-sm text-gray-400">{t.choose}</p>
                </div>

                <div className="mb-6 rounded-2xl border border-pink-400/20 bg-[#151525] p-5">
                  <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-200">
                    <FolderOpen size={19} className="text-pink-400" />
                    {t.destination}
                  </label>
                  <select
                    value={collection}
                    onChange={(e) => setCollection(e.target.value as Collection)}
                    className="w-full rounded-xl border border-white/10 bg-[#090914] p-4 text-white outline-none focus:border-pink-500"
                  >
                    <option value="Queen">👑 Queen — {t.queenDesc}</option>
                    <option value="King">👑 King — {t.kingDesc}</option>
                    <option value="Queen-King">❤️ Queen & King — {t.coupleDesc}</option>
                  </select>
                </div>

                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  hidden
                  onChange={(e) => {
                    void uploadFiles(e.target.files, "image");
                    e.currentTarget.value = "";
                  }}
                />

                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/*"
                  multiple
                  hidden
                  onChange={(e) => {
                    void uploadFiles(e.target.files, "video");
                    e.currentTarget.value = "";
                  }}
                />

                <div className="grid gap-6 xl:grid-cols-2">
                  <UploadCard
                    title={t.photos}
                    description={t.photoDesc}
                    icon={<ImageIcon size={27} />}
                    loading={loadingPhoto}
                    progress={photoProgress}
                    state={photoState}
                    onClick={() => photoInputRef.current?.click()}
                    preview={imageUrl}
                    type="image"
                  />

                  <UploadCard
                    title={t.videos}
                    description={t.videoDesc}
                    icon={<Video size={27} />}
                    loading={loadingVideo}
                    progress={videoProgress}
                    state={videoState}
                    onClick={() => videoInputRef.current?.click()}
                    preview={videoUrl}
                    type="video"
                  />
                </div>

                {uploadMessage && (
                  <p className="mt-5 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-gray-200">
                    {uploadMessage}
                  </p>
                )}
              </section>

              <footer className="mt-12 border-t border-white/10 py-7 text-center">
                <div className="flex items-center justify-center gap-2 text-pink-400">
                  <Heart size={17} fill="currentColor" />
                  <span className="text-sm font-semibold">Carlos & Miu Love</span>
                </div>
                <p className="mt-2 text-xs text-gray-500">{t.footer}</p>
              </footer>
            </div>
          </div>
        </div>
      </main>
    </AdminGuard>
  );
}
