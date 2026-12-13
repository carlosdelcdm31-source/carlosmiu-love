
"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import {
  Image as ImageIcon,
  Video,
  Music,
  Upload,
  LogOut,
  Languages,
  Crown,
  Heart,
  Folder,
  CheckCircle2,
  Loader2,
  X,
  FileImage,
  LayoutDashboard,
} from "lucide-react";

import { auth } from "@/lib/firebase";
import { useLanguage } from "../context/LanguageContext";
import AdminGuard from "./AdminGuard";

type Language = "es" | "vi" | "en";
type Collection = "Queen" | "King" | "Queen-King";
type MediaType = "image" | "video" | "audio";

const CLOUD_NAME = "fyosvefc";
const UPLOAD_PRESET = "carlosmiu";

const translations = {
  es: {
    dashboard: "Panel de administración",
    subtitle: "Gestiona vuestros recuerdos en un solo lugar.",
    albums: "Álbumes",
    upload: "Subir archivos",
    selectAlbum: "Selecciona el álbum de destino",
    queen: "Queen",
    king: "King",
    together: "Queen & King",
    queenDesc: "Los recuerdos de Miu",
    kingDesc: "Los recuerdos de Carlos",
    togetherDesc: "Nuestros recuerdos juntos",
    chooseFiles: "Seleccionar archivos",
    dragFiles: "Selecciona fotos, vídeos o audios",
    formats: "Puedes seleccionar varios archivos a la vez.",
    images: "Fotos",
    videos: "Vídeos",
    audios: "Audios",
    destination: "Álbum de destino",
    startUpload: "Subir archivos",
    uploading: "Subiendo archivos...",
    success: "¡Archivos subidos correctamente!",
    error: "No se pudieron subir algunos archivos.",
    noFiles: "Primero selecciona uno o varios archivos.",
    selected: "archivos seleccionados",
    recent: "Última subida",
    noPreview: "Todavía no has subido archivos.",
    logout: "Cerrar sesión",
    language: "Idioma",
    ready: "Listo para subir",
    processing: "Procesando",
    completed: "Completado",
    remove: "Quitar archivos",
    note: "Los archivos se guardan en Cloudinary dentro de la carpeta del álbum elegido.",
  },
  vi: {
    dashboard: "Bảng quản trị",
    subtitle: "Quản lý những kỷ niệm của hai chúng ta tại đây.",
    albums: "Album",
    upload: "Tải tệp lên",
    selectAlbum: "Chọn album muốn lưu",
    queen: "Queen",
    king: "King",
    together: "Queen & King",
    queenDesc: "Kỷ niệm của Miu",
    kingDesc: "Kỷ niệm của Carlos",
    togetherDesc: "Kỷ niệm của chúng ta",
    images: "Ảnh",
    videos: "Video",
    audios: "Âm thanh",
    destination: "Album lưu trữ",
    chooseFiles: "Chọn tệp",
    dragFiles: "Chọn ảnh, video hoặc âm thanh",
    formats: "Bạn có thể chọn nhiều tệp cùng lúc.",
    startUpload: "Bắt đầu tải lên",
    uploading: "Đang tải tệp lên...",
    success: "Tải tệp lên thành công!",
    error: "Không thể tải lên một số tệp.",
    noFiles: "Vui lòng chọn ít nhất một tệp.",
    selected: "tệp đã chọn",
    recent: "Tệp tải lên gần nhất",
    noPreview: "Bạn chưa tải tệp nào lên.",
    logout: "Đăng xuất",
    language: "Ngôn ngữ",
    ready: "Sẵn sàng tải lên",
    processing: "Đang xử lý",
    completed: "Hoàn tất",
    remove: "Xóa danh sách",
    note: "Tệp được lưu trên Cloudinary trong thư mục album đã chọn.",
  },
  en: {
    dashboard: "Admin dashboard",
    subtitle: "Manage your memories in one place.",
    albums: "Albums",
    upload: "Upload files",
    selectAlbum: "Select destination album",
    queen: "Queen",
    king: "King",
    together: "Queen & King",
    queenDesc: "Miu's memories",
    kingDesc: "Carlos's memories",
    togetherDesc: "Our memories together",
    images: "Photos",
    videos: "Videos",
    audios: "Audio",
    destination: "Destination album",
    chooseFiles: "Choose files",
    dragFiles: "Select photos, videos or audio",
    formats: "You can select multiple files at once.",
    startUpload: "Upload files",
    uploading: "Uploading files...",
    success: "Files uploaded successfully!",
    error: "Some files could not be uploaded.",
    noFiles: "Please select one or more files first.",
    selected: "files selected",
    recent: "Latest upload",
    noPreview: "You haven't uploaded any files yet.",
    logout: "Log out",
    language: "Language",
    ready: "Ready to upload",
    processing: "Processing",
    completed: "Completed",
    remove: "Clear selection",
    note: "Files are saved in Cloudinary inside the selected album folder.",
  },
};

function AdminContent() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const t = translations[language as Language] || translations.es;

  const [collection, setCollection] = useState<Collection>("Queen-King");
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [lastUpload, setLastUpload] = useState<{
    url: string;
    type: MediaType;
    name: string;
  } | null>(null);

  const fileInput = useRef<HTMLInputElement>(null);

  const albums: {
    id: Collection;
    title: string;
    description: string;
    icon: typeof Crown;
  }[] = [
    {
      id: "Queen",
      title: t.queen,
      description: t.queenDesc,
      icon: Crown,
    },
    {
      id: "King",
      title: t.king,
      description: t.kingDesc,
      icon: Crown,
    },
    {
      id: "Queen-King",
      title: t.together,
      description: t.togetherDesc,
      icon: Heart,
    },
  ];

  function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files || []);
    setFiles((previous) => [...previous, ...selected]);
    setMessage("");
    setError("");

    // Permite volver a seleccionar el mismo archivo.
    event.target.value = "";
  }

  function removeFiles() {
    setFiles([]);
    setMessage("");
    setError("");
  }

  function getMediaType(file: File): MediaType {
    if (file.type.startsWith("video/")) return "video";
    if (file.type.startsWith("audio/")) return "audio";
    return "image";
  }

  async function uploadFiles() {
    if (files.length === 0) {
      setError(t.noFiles);
      return;
    }

    setUploading(true);
    setProgress(0);
    setMessage("");
    setError("");

    let completed = 0;
    let failed = 0;
    let latest: typeof lastUpload = null;

    for (const file of files) {
      try {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", UPLOAD_PRESET);
        formData.append("folder", collection);

        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,
          {
            method: "POST",
            body: formData,
          }
        );

        if (!response.ok) {
          throw new Error("Upload failed");
        }

        const result = await response.json();

        latest = {
          url: result.secure_url,
          type: getMediaType(file),
          name: file.name,
        };

        completed++;
      } catch {
        failed++;
      }

      setProgress(
        Math.round(((completed + failed) / files.length) * 100)
      );
    }

    setUploading(false);
    setFiles([]);

    if (latest) {
      setLastUpload(latest);
    }

    if (failed === 0) {
      setMessage(t.success);
    } else {
      setError(`${t.error} (${failed})`);
    }
  }

  async function handleLogout() {
    try {
      await signOut(auth);
      router.replace("/admin/login");
    } catch {
      setError("No se pudo cerrar la sesión.");
    }
  }

  const totalSize = files.reduce((total, file) => total + file.size, 0);

  function formatSize(bytes: number) {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  return (
    <main className="min-h-screen bg-[#09090f] text-white">
      <div className="mx-auto flex min-h-screen max-w-[1500px]">
        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0e0e17] p-6 md:flex md:flex-col">
          <div className="mb-12 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pink-500/15 text-pink-300">
              <Heart size={23} />
            </div>
            <div>
              <p className="font-semibold tracking-wide">Carlos & Miu</p>
              <p className="text-xs text-white/40">Private memories</p>
            </div>
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/35">
            {t.dashboard}
          </p>

          <div className="flex items-center gap-3 rounded-xl bg-pink-500/10 px-4 py-3 text-pink-200">
            <LayoutDashboard size={18} />
            <span className="text-sm">{t.dashboard}</span>
          </div>

          <div className="mt-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/35">
              {t.albums}
            </p>
            <div className="space-y-2">
              {albums.map((album) => {
                const Icon = album.icon;
                return (
                  <button
                    key={album.id}
                    onClick={() => setCollection(album.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                      collection === album.id
                        ? "bg-white/10 text-white"
                        : "text-white/50 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon size={17} />
                    {album.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-auto border-t border-white/10 pt-5">
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/50 transition hover:bg-red-500/10 hover:text-red-300"
            >
              <LogOut size={18} />
              {t.logout}
            </button>
          </div>
        </aside>

        <section className="min-w-0 flex-1 p-4 sm:p-7 lg:p-10">
          <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm text-pink-300">
                <Heart size={15} />
                Carlos & Miu Love
              </div>
              <h1 className="text-2xl font-semibold sm:text-3xl">
                {t.dashboard}
              </h1>
              <p className="mt-2 text-sm text-white/45">{t.subtitle}</p>
            </div>

            <div className="flex items-center gap-2">
              <Languages size={17} className="text-white/50" />
              <select
                value={language}
                onChange={(event) =>
                  setLanguage(event.target.value as Language)
                }
                className="rounded-xl border border-white/10 bg-[#171722] px-3 py-2.5 text-sm text-white outline-none"
                aria-label={t.language}
              >
                <option value="es">Español</option>
                <option value="vi">Tiếng Việt</option>
                <option value="en">English</option>
              </select>

              <button
                onClick={handleLogout}
                className="rounded-xl border border-white/10 p-2.5 text-white/60 hover:bg-white/10 md:hidden"
                aria-label={t.logout}
              >
                <LogOut size={18} />
              </button>
            </div>
          </header>

          <div className="mb-9">
            <div className="mb-4 flex items-center gap-2">
              <Folder size={18} className="text-pink-300" />
              <h2 className="font-semibold">{t.albums}</h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {albums.map((album) => {
                const Icon = album.icon;
                const active = collection === album.id;

                return (
                  <button
                    key={album.id}
                    onClick={() => setCollection(album.id)}
                    className={`rounded-2xl border p-5 text-left transition ${
                      active
                        ? "border-pink-400/50 bg-pink-500/10"
                        : "border-white/10 bg-white/[0.03] hover:border-white/25"
                    }`}
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                          active
                            ? "bg-pink-500/20 text-pink-200"
                            : "bg-white/10 text-white/60"
                        }`}
                      >
                        <Icon size={21} />
                      </div>
                      {active && (
                        <CheckCircle2
                          size={19}
                          className="text-pink-300"
                        />
                      )}
                    </div>
                    <h3 className="text-lg font-semibold">{album.title}</h3>
                    <p className="mt-1 text-sm text-white/45">
                      {album.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#11111b] p-5 sm:p-7">
            <div className="mb-6">
              <div className="mb-2 flex items-center gap-2 text-pink-300">
                <Upload size={19} />
                <span className="text-sm font-medium">{t.upload}</span>
              </div>
              <h2 className="text-xl font-semibold">{t.selectAlbum}</h2>
              <p className="mt-2 text-sm text-white/45">
                {t.note}
              </p>
            </div>

            <label className="mb-5 block text-sm text-white/65">
              {t.destination}
              <select
                value={collection}
                onChange={(event) =>
                  setCollection(event.target.value as Collection)
                }
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#1a1a27] px-4 py-3 text-white outline-none focus:border-pink-400/60"
              >
                <option value="Queen">Queen</option>
                <option value="King">King</option>
                <option value="Queen-King">Queen & King</option>
              </select>
            </label>

            <input
              ref={fileInput}
              type="file"
              multiple
              accept="image/*,video/*,audio/*"
              onChange={handleFiles}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              disabled={uploading}
              className="flex min-h-48 w-full flex-col items-center justify-center rounded-2xl border border-dashed border-pink-300/30 bg-pink-500/[0.04] px-5 text-center transition hover:border-pink-300/70 hover:bg-pink-500/[0.08] disabled:opacity-50"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-500/15 text-pink-200">
                <Upload size={25} />
              </div>
              <span className="font-medium">{t.dragFiles}</span>
              <span className="mt-2 text-sm text-white/40">
                {t.formats}
              </span>
              <span className="mt-4 rounded-xl bg-white/10 px-4 py-2 text-sm text-white">
                {t.chooseFiles}
              </span>
            </button>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-white/[0.04] p-3 text-center">
                <ImageIcon className="mx-auto mb-2 text-pink-300" size={20} />
                <p className="text-xs text-white/60">{t.images}</p>
              </div>
              <div className="rounded-xl bg-white/[0.04] p-3 text-center">
                <Video className="mx-auto mb-2 text-pink-300" size={20} />
                <p className="text-xs text-white/60">{t.videos}</p>
              </div>
              <div className="rounded-xl bg-white/[0.04] p-3 text-center">
                <Music className="mx-auto mb-2 text-pink-300" size={20} />
                <p className="text-xs text-white/60">{t.audios}</p>
              </div>
            </div>

            {files.length > 0 && (
              <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-medium">
                      {files.length} {t.selected}
                    </p>
                    <p className="mt-1 text-xs text-white/40">
                      {formatSize(totalSize)}
                    </p>
                  </div>
                  <button
                    onClick={removeFiles}
                    disabled={uploading}
                    className="flex items-center gap-2 text-xs text-white/45 hover:text-red-300 disabled:opacity-40"
                  >
                    <X size={15} />
                    {t.remove}
                  </button>
                </div>

                <div className="max-h-52 space-y-2 overflow-y-auto">
                  {files.map((file, index) => {
                    const type = getMediaType(file);
                    const Icon =
                      type === "image"
                        ? ImageIcon
                        : type === "video"
                          ? Video
                          : Music;

                    return (
                      <div
                        key={`${file.name}-${index}`}
                        className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-3"
                      >
                        <Icon size={18} className="shrink-0 text-pink-300" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm">{file.name}</p>
                          <p className="text-xs text-white/35">
                            {formatSize(file.size)}
                          </p>
                        </div>
                        <FileImage
                          size={16}
                          className="shrink-0 text-white/25"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {uploading && (
              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-white/70">
                    <Loader2 size={16} className="animate-spin" />
                    {t.uploading}
                  </span>
                  <span className="text-pink-300">{progress}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-pink-400 transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {message && (
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-green-400/20 bg-green-400/10 p-3 text-sm text-green-300">
                <CheckCircle2 size={18} />
                {message}
              </div>
            )}

            {error && (
              <div className="mt-5 rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300">
                {error}
              </div>
            )}

            <button
              onClick={uploadFiles}
              disabled={uploading || files.length === 0}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-pink-500 px-5 py-4 font-semibold text-white transition hover:bg-pink-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {uploading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  {t.uploading}
                </>
              ) : (
                <>
                  <Upload size={18} />
                  {t.startUpload}
                </>
              )}
            </button>
          </div>

          <div className="mt-7">
            <h2 className="mb-4 flex items-center gap-2 font-semibold">
              <CheckCircle2 size={18} className="text-pink-300" />
              {t.recent}
            </h2>

            {lastUpload ? (
              <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                {lastUpload.type === "image" ? (
                  <img
                    src={lastUpload.url}
                    alt={lastUpload.name}
                    className="h-20 w-20 rounded-xl object-cover"
                  />
                ) : lastUpload.type === "video" ? (
                  <video
                    src={lastUpload.url}
                    controls
                    className="h-20 w-32 rounded-xl bg-black object-cover"
                  />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-pink-500/10 text-pink-300">
                    <Music size={28} />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{lastUpload.name}</p>
                  <p className="mt-1 text-xs text-white/40">
                    {collection}
                  </p>
                  {lastUpload.type === "audio" && (
                    <audio
                      controls
                      src={lastUpload.url}
                      className="mt-3 max-w-full"
                    />
                  )}
                </div>
              </div>
            ) : (
              <p className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/40">
                {t.noPreview}
              </p>
            )}
          </div>

          <footer className="py-8 text-center text-xs text-white/25">
            Made with <span className="text-pink-400">♥</span> for Carlos & Miu
          </footer>
        </section>
      </div>
    </main>
  );
}

export default function AdminPage() {
  return (
    <AdminGuard>
      <AdminContent />
    </AdminGuard>
  );
}
