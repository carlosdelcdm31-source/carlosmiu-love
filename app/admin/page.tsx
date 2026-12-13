
"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import {
  Heart,
  Crown,
  Image as ImageIcon,
  Video,
  Music,
  Upload,
  LogOut,
  Languages,
  CheckCircle2,
  Loader2,
  X,
  Folder,
} from "lucide-react";

import { auth } from "@/lib/firebase";
import { useLanguage } from "../context/LanguageContext";
import AdminGuard from "./AdminGuard";

type Collection = "Queen" | "King" | "Queen-King";
type MediaType = "image" | "video" | "audio";
type Language = "es" | "vi" | "en";

const CLOUD_NAME = "fyosvefc";
const UPLOAD_PRESET = "carlosmiu";

const words = {
  es: {
    title: "Panel de administración",
    subtitle: "Todos vuestros recuerdos, en un solo lugar.",
    albums: "Selecciona un álbum",
    queen: "Queen",
    king: "King",
    together: "Queen & King",
    queenDesc: "Recuerdos de Miu",
    kingDesc: "Recuerdos de Carlos",
    togetherDesc: "Nuestros recuerdos juntos",
    media: "¿Qué quieres subir?",
    photos: "Fotos",
    videos: "Vídeos",
    audios: "Audios",
    choose: "Seleccionar archivos",
    selected: "Archivos seleccionados",
    upload: "Subir archivos",
    uploading: "Subiendo...",
    success: "¡Subida completada!",
    error: "No se pudieron subir algunos archivos.",
    empty: "Selecciona uno o varios archivos.",
    clear: "Limpiar selección",
    destination: "Álbum seleccionado",
    language: "Idioma",
    logout: "Cerrar sesión",
    note: "Puedes seleccionar varios archivos a la vez.",
  },
  vi: {
    title: "Bảng quản trị",
    subtitle: "Tất cả kỷ niệm của chúng ta ở một nơi.",
    albums: "Chọn album",
    queen: "Queen",
    king: "King",
    together: "Queen & King",
    queenDesc: "Kỷ niệm của Miu",
    kingDesc: "Kỷ niệm của Carlos",
    togetherDesc: "Kỷ niệm của chúng ta",
    media: "Bạn muốn tải lên gì?",
    photos: "Ảnh",
    videos: "Video",
    audios: "Âm thanh",
    choose: "Chọn tệp",
    selected: "Tệp đã chọn",
    upload: "Tải tệp lên",
    uploading: "Đang tải lên...",
    success: "Tải lên thành công!",
    error: "Không thể tải lên một số tệp.",
    empty: "Vui lòng chọn một hoặc nhiều tệp.",
    clear: "Xóa lựa chọn",
    destination: "Album đã chọn",
    language: "Ngôn ngữ",
    logout: "Đăng xuất",
    note: "Bạn có thể chọn nhiều tệp cùng lúc.",
  },
  en: {
    title: "Admin dashboard",
    subtitle: "All your memories in one place.",
    albums: "Choose an album",
    queen: "Queen",
    king: "King",
    together: "Queen & King",
    queenDesc: "Miu's memories",
    kingDesc: "Carlos's memories",
    togetherDesc: "Our memories together",
    media: "What would you like to upload?",
    photos: "Photos",
    videos: "Videos",
    audios: "Audio",
    choose: "Choose files",
    selected: "Selected files",
    upload: "Upload files",
    uploading: "Uploading...",
    success: "Upload completed!",
    error: "Some files could not be uploaded.",
    empty: "Select one or more files.",
    clear: "Clear selection",
    destination: "Selected album",
    language: "Language",
    logout: "Log out",
    note: "You can select multiple files at once.",
  },
};

function AdminContent() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const t = words[language as Language] || words.es;

  const [collection, setCollection] =
    useState<Collection>("Queen-King");

  const [mediaType, setMediaType] =
    useState<MediaType>("image");

  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const imageInput = useRef<HTMLInputElement>(null);
  const videoInput = useRef<HTMLInputElement>(null);
  const audioInput = useRef<HTMLInputElement>(null);

  const albums = [
    {
      id: "Queen" as const,
      title: t.queen,
      description: t.queenDesc,
      icon: Crown,
    },
    {
      id: "King" as const,
      title: t.king,
      description: t.kingDesc,
      icon: Crown,
    },
    {
      id: "Queen-King" as const,
      title: t.together,
      description: t.togetherDesc,
      icon: Heart,
    },
  ];

  const mediaOptions = [
    {
      id: "image" as const,
      title: t.photos,
      icon: ImageIcon,
    },
    {
      id: "video" as const,
      title: t.videos,
      icon: Video,
    },
    {
      id: "audio" as const,
      title: t.audios,
      icon: Music,
    },
  ];

  function addFiles(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files || []);

    setFiles((previous) => [...previous, ...selected]);
    setMessage("");
    setError("");

    event.target.value = "";
  }

  function openFilePicker(type: MediaType) {
    setMediaType(type);

    if (type === "image") imageInput.current?.click();
    if (type === "video") videoInput.current?.click();
    if (type === "audio") audioInput.current?.click();
  }

  function removeFile(index: number) {
    setFiles((previous) => previous.filter((_, i) => i !== index));
  }

  function formatSize(bytes: number) {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  async function uploadFiles() {
    if (!files.length) {
      setError(t.empty);
      return;
    }

    setUploading(true);
    setProgress(0);
    setMessage("");
    setError("");

    let completed = 0;
    let failed = 0;
    let firstError = "";

    for (const file of files) {
      try {
        const formData = new FormData();

        formData.append("file", file);
        formData.append("upload_preset", UPLOAD_PRESET);
        formData.append("folder", collection);

        const isAudio =
          file.type.startsWith("audio/") ||
          /\.(mp3|m4a|wav|aac|ogg)$/i.test(file.name);

        const isVideo = file.type.startsWith("video/");

        const resourceType =
          isAudio || isVideo ? "video" : "image";

        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${resourceType}/upload`,
          {
            method: "POST",
            body: formData,
          }
        );

        const result = await response.json();

        if (!response.ok) {
          console.error("Cloudinary:", result);
          throw new Error(
            result.error?.message || "Error al subir el archivo"
          );
        }

        completed++;
      } catch (uploadError) {
        console.error("Error de subida:", uploadError);
        failed++;

        if (!firstError && uploadError instanceof Error) {
          firstError = uploadError.message;
        }
      }

      setProgress(
        Math.round(((completed + failed) / files.length) * 100)
      );
    }

    setUploading(false);
    setFiles([]);

    if (failed === 0) {
      setMessage(t.success);
    } else {
      setError(
        `${t.error} ${failed}. ${firstError}`
      );
    }
  }

  async function logout() {
    await signOut(auth);
    router.replace("/admin/login");
  }

  return (
    <main className="min-h-screen bg-[#09090f] px-4 py-6 text-white sm:px-7 sm:py-9">
      <div className="mx-auto max-w-5xl">

        <header className="mb-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-500/15 text-pink-300">
              <Heart size={25} />
            </div>

            <div>
              <p className="text-lg font-bold">Carlos & Miu</p>
              <p className="text-xs text-white/40">
                Private memories
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Languages size={17} className="text-white/50" />

            <select
              value={language}
              onChange={(event) =>
                setLanguage(event.target.value as Language)
              }
              className="max-w-[115px] rounded-xl border border-white/10 bg-[#171722] px-2 py-2.5 text-sm text-white outline-none"
              aria-label={t.language}
            >
              <option value="es">Español</option>
              <option value="vi">Tiếng Việt</option>
              <option value="en">English</option>
            </select>

            <button
              onClick={logout}
              className="rounded-xl border border-white/10 p-2.5 text-white/60 hover:bg-white/10"
              aria-label={t.logout}
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <section className="mb-8">
          <p className="mb-2 text-sm font-medium text-pink-300">
            LOVE ADMINISTRATION
          </p>

          <h1 className="text-2xl font-bold sm:text-3xl">
            {t.title}
          </h1>

          <p className="mt-2 text-sm text-white/45">
            {t.subtitle}
          </p>
        </section>

        <section className="mb-8">
          <div className="mb-4 flex items-center gap-2">
            <Folder size={18} className="text-pink-300" />
            <h2 className="font-semibold">{t.albums}</h2>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {albums.map((album) => {
              const Icon = album.icon;
              const active = collection === album.id;

              return (
                <button
                  key={album.id}
                  onClick={() => setCollection(album.id)}
                  className={`relative min-w-0 rounded-2xl border p-3 text-left transition sm:p-5 ${
                    active
                      ? "border-pink-400/70 bg-pink-500/15"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <Icon
                      size={22}
                      className={
                        active ? "text-pink-300" : "text-white/50"
                      }
                    />

                    {active && (
                      <CheckCircle2
                        size={16}
                        className="text-pink-300"
                      />
                    )}
                  </div>

                  <p className="truncate text-sm font-bold sm:text-base">
                    {album.title}
                  </p>

                  <p className="mt-1 hidden text-xs text-white/40 sm:block">
                    {album.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-[#12121c] p-4 sm:p-7">
          <div className="mb-6">
            <p className="mb-2 text-sm font-medium text-pink-300">
              {t.media}
            </p>

            <h2 className="text-xl font-bold">
              {t.destination}:{" "}
              {albums.find((album) => album.id === collection)?.title}
            </h2>
          </div>

          <input
            ref={imageInput}
            type="file"
            accept="image/*"
            multiple
            onChange={addFiles}
            className="hidden"
          />

          <input
            ref={videoInput}
            type="file"
            accept="video/*"
            multiple
            onChange={addFiles}
            className="hidden"
          />

          <input
            ref={audioInput}
            type="file"
            accept="audio/*,.mp3,.m4a,.wav,.aac,.ogg"
            multiple
            onChange={addFiles}
            className="hidden"
          />

          <div className="grid grid-cols-3 gap-3">
            {mediaOptions.map((option) => {
              const Icon = option.icon;
              const active = mediaType === option.id;

              return (
                <button
                  key={option.id}
                  onClick={() => openFilePicker(option.id)}
                  disabled={uploading}
                  className={`flex min-h-28 flex-col items-center justify-center gap-3 rounded-2xl border p-3 transition ${
                    active
                      ? "border-pink-400/60 bg-pink-500/15 text-pink-200"
                      : "border-white/10 bg-white/[0.04] text-white/65 hover:bg-white/[0.08]"
                  }`}
                >
                  <Icon size={27} />
                  <span className="text-sm font-semibold">
                    {option.title}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-center text-xs text-white/40">
            {t.note}
          </p>

          <div className="mt-6 rounded-2xl border border-dashed border-white/15 bg-black/20 p-4">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold">
                {t.selected} ({files.length})
              </h3>

              {files.length > 0 && (
                <button
                  onClick={() => setFiles([])}
                  disabled={uploading}
                  className="text-xs text-pink-300 hover:text-pink-200"
                >
                  {t.clear}
                </button>
              )}
            </div>

            {files.length === 0 ? (
              <div className="py-7 text-center">
                <Upload
                  size={30}
                  className="mx-auto mb-3 text-white/30"
                />
                <p className="text-sm text-white/45">
                  {t.empty}
                </p>
              </div>
            ) : (
              <div className="max-h-64 space-y-2 overflow-y-auto">
                {files.map((file, index) => (
                  <div
                    key={`${file.name}-${index}`}
                    className="flex items-center gap-3 rounded-xl bg-white/[0.05] p-3"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-pink-500/15 text-pink-300">
                      {file.type.startsWith("audio/") ||
                      /\.(mp3|m4a|wav|aac|ogg)$/i.test(file.name) ? (
                        <Music size={18} />
                      ) : file.type.startsWith("video/") ? (
                        <Video size={18} />
                      ) : (
                        <ImageIcon size={18} />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm">{file.name}</p>
                      <p className="text-xs text-white/40">
                        {formatSize(file.size)}
                      </p>
                    </div>

                    <button
                      onClick={() => removeFile(index)}
                      disabled={uploading}
                      className="rounded-lg p-2 text-white/40 hover:bg-red-500/10 hover:text-red-300"
                      aria-label="Remove file"
                    >
                      <X size={17} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {uploading && (
            <div className="mt-5">
              <div className="mb-2 flex justify-between text-xs">
                <span className="text-white/60">{t.uploading}</span>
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
            <div className="mt-5 flex items-center gap-2 rounded-xl bg-green-500/10 p-3 text-sm text-green-300">
              <CheckCircle2 size={18} />
              {message}
            </div>
          )}

          {error && (
            <div className="mt-5 rounded-xl bg-red-500/10 p-3 text-sm text-red-300">
              {error}
            </div>
          )}

          <button
            onClick={uploadFiles}
            disabled={uploading || files.length === 0}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-600 to-rose-500 px-5 py-4 font-bold text-white shadow-lg shadow-pink-900/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {uploading ? (
              <>
                <Loader2 size={19} className="animate-spin" />
                {t.uploading}
              </>
            ) : (
              <>
                <Upload size={19} />
                {t.upload}
              </>
            )}
          </button>
        </section>

        <footer className="py-8 text-center text-xs text-white/30">
          Made with <span className="text-pink-400">♥</span> for Carlos & Miu
        </footer>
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
