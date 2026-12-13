
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import {
  collection,
  doc,
  getDocs,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

import {
  Heart, Image as ImageIcon, Video, Music, Search, LogOut,
  Languages, Folder, Loader2, Play, X, RefreshCw,
  FileImage, FileVideo, FileAudio, Pencil, Save,
  CheckSquare, Square, FolderInput,
} from "lucide-react";

import { auth, db } from "@/lib/firebase";
import { useLanguage } from "../context/LanguageContext";
import AdminGuard from "./AdminGuard";

type MediaType = "image" | "video" | "audio";
type Collection = "Queen" | "King" | "Queen-King";
type Language = "es" | "vi" | "en";

type MediaItem = {
  id: string;
  public_id: string;
  name: string;
  url: string;
  resource_type: MediaType;
  format: string;
  width?: number;
  height?: number;
  duration?: number;
  bytes: number;
  created_at: string;
  folder?: string;
  collection: Collection;
  thumbnail_url?: string;
};

const translations = {
  es: {
    title: "Biblioteca multimedia",
    subtitle: "Todos vuestros recuerdos en un solo lugar.",
    all: "Todos",
    photos: "Fotos",
    videos: "Vídeos",
    audios: "Audios",
    search: "Buscar por nombre...",
    queen: "Queen",
    king: "King",
    together: "Queen & King",
    loading: "Cargando recuerdos...",
    empty: "No hay archivos en esta categoría.",
    error: "No se pudo cargar la biblioteca.",
    retry: "Volver a cargar",
    logout: "Cerrar sesión",
    total: "Archivos",
    close: "Cerrar",
    noName: "Archivo sin nombre",
    edit: "Editar",
    save: "Guardar cambios",
    cancel: "Cancelar",
    newName: "Nombre del archivo",
    album: "Álbum",
    saved: "Cambios guardados correctamente.",
    saveError: "No se pudieron guardar los cambios.",
    saving: "Guardando...",
    select: "Seleccionar",
    selectAll: "Seleccionar visibles",
    deselect: "Quitar selección",
    selected: "seleccionados",
    move: "Mover seleccionados",
    moving: "Moviendo...",
    moved: "Álbum actualizado correctamente.",
    moveError: "No se pudo cambiar el álbum.",
  },
  vi: {
    title: "Thư viện đa phương tiện",
    subtitle: "Tất cả kỷ niệm của chúng ta ở một nơi.",
    all: "Tất cả",
    photos: "Ảnh",
    videos: "Video",
    audios: "Âm thanh",
    search: "Tìm theo tên...",
    queen: "Queen",
    king: "King",
    together: "Queen & King",
    loading: "Đang tải kỷ niệm...",
    empty: "Không có tệp trong danh mục này.",
    error: "Không thể tải thư viện.",
    retry: "Tải lại",
    logout: "Đăng xuất",
    total: "Tệp",
    close: "Đóng",
    noName: "Tệp không có tên",
    edit: "Chỉnh sửa",
    save: "Lưu thay đổi",
    cancel: "Hủy",
    newName: "Tên tệp",
    album: "Album",
    saved: "Đã lưu thay đổi.",
    saveError: "Không thể lưu thay đổi.",
    saving: "Đang lưu...",
    select: "Chọn",
    selectAll: "Chọn tất cả đang hiển thị",
    deselect: "Bỏ chọn",
    selected: "đã chọn",
    move: "Chuyển album",
    moving: "Đang chuyển...",
    moved: "Đã cập nhật album.",
    moveError: "Không thể chuyển album.",
  },
  en: {
    title: "Media library",
    subtitle: "All your memories in one place.",
    all: "All",
    photos: "Photos",
    videos: "Videos",
    audios: "Audio",
    search: "Search by name...",
    queen: "Queen",
    king: "King",
    together: "Queen & King",
    loading: "Loading memories...",
    empty: "There are no files in this category.",
    error: "Could not load the library.",
    retry: "Reload",
    logout: "Log out",
    total: "Files",
    close: "Close",
    noName: "Unnamed file",
    edit: "Edit",
    save: "Save changes",
    cancel: "Cancel",
    newName: "File name",
    album: "Album",
    saved: "Changes saved successfully.",
    saveError: "Could not save changes.",
    saving: "Saving...",
    select: "Select",
    selectAll: "Select visible",
    deselect: "Clear selection",
    selected: "selected",
    move: "Move selected",
    moving: "Moving...",
    moved: "Album updated successfully.",
    moveError: "Could not change album.",
  },
};

function formatSize(bytes: number) {
  if (!bytes) return "—";
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(date: string) {
  if (!date) return "";
  return new Date(date).toLocaleDateString();
}

function AdminContent() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const t = translations[language as Language] || translations.es;

  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [type, setType] = useState<"all" | MediaType>("all");
  const [collectionFilter, setCollectionFilter] =
    useState<"all" | Collection>("all");

  const [selected, setSelected] = useState<MediaItem | null>(null);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [editCollection, setEditCollection] =
    useState<Collection>("Queen-King");

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkCollection, setBulkCollection] =
    useState<Collection>("Queen-King");

  const [saving, setSaving] = useState(false);
  const [moving, setMoving] = useState(false);
  const [message, setMessage] = useState("");

  async function loadMedia() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/media", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || t.error);
      }

      const files: MediaItem[] = Array.isArray(data.media)
        ? data.media
        : [];

      const metadataSnapshot = await getDocs(
        collection(db, "media_metadata")
      );

      const metadata = new Map<string, any>();

      metadataSnapshot.forEach((item) => {
        if (item.id !== "_init") {
          metadata.set(item.id, item.data());
        }
      });

      const mergedFiles = files.map((file) => {
        const saved = metadata.get(file.id);

        return {
          ...file,
          name: saved?.name || file.name,
          collection: saved?.collection || file.collection,
        };
      });

      setMedia(mergedFiles);
    } catch (err) {
      console.error("Error loading media:", err);
      setError(t.error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMedia();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    return media.filter((item) => {
      const matchesType =
        type === "all" || item.resource_type === type;

      const matchesCollection =
        collectionFilter === "all" ||
        item.collection === collectionFilter;

      const matchesSearch = item.name
        ?.toLowerCase()
        .includes(search.toLowerCase());

      return matchesType && matchesCollection && matchesSearch;
    });
  }, [media, type, collectionFilter, search]);

  const counts = useMemo(
    () => ({
      all: media.length,
      image: media.filter((item) => item.resource_type === "image").length,
      video: media.filter((item) => item.resource_type === "video").length,
      audio: media.filter((item) => item.resource_type === "audio").length,
    }),
    [media]
  );

  async function logout() {
    await signOut(auth);
    router.replace("/admin/login");
  }

  function startEditing(item: MediaItem) {
    setEditName(item.name || "");
    setEditCollection(item.collection || "Queen-King");
    setMessage("");
    setEditing(true);
  }

  function cancelEditing() {
    setEditing(false);
    setMessage("");
  }

  async function saveChanges() {
    if (!selected || saving) return;

    const cleanName = editName.trim();

    if (!cleanName) {
      setMessage(t.saveError);
      return;
    }

    setSaving(true);
    setMessage("");

    const updatedItem = {
      ...selected,
      name: cleanName,
      collection: editCollection,
    };

    try {
      await setDoc(
        doc(db, "media_metadata", selected.id),
        {
          name: cleanName,
          collection: editCollection,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      setMedia((previous) =>
        previous.map((item) =>
          item.id === selected.id ? updatedItem : item
        )
      );

      setSelected(updatedItem);
      setEditing(false);
      setMessage(t.saved);
    } catch (err) {
      console.error("Error saving metadata:", err);
      setMessage(t.saveError);
    } finally {
      setSaving(false);
    }
  }

  function toggleSelection(id: string) {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((itemId) => itemId !== id)
        : [...previous, id]
    );
  }

  function toggleAllVisible() {
    const visibleIds = filtered.map((item) => item.id);
    const allSelected = visibleIds.every((id) =>
      selectedIds.includes(id)
    );

    if (allSelected) {
      setSelectedIds((previous) =>
        previous.filter((id) => !visibleIds.includes(id))
      );
    } else {
      setSelectedIds((previous) =>
        Array.from(new Set([...previous, ...visibleIds]))
      );
    }
  }

  async function moveSelected() {
    if (selectedIds.length === 0 || moving) return;

    setMoving(true);
    setMessage("");

    try {
      await Promise.all(
        selectedIds.map((id) =>
          setDoc(
            doc(db, "media_metadata", id),
            {
              collection: bulkCollection,
              updatedAt: serverTimestamp(),
            },
            { merge: true }
          )
        )
      );

      setMedia((previous) =>
        previous.map((item) =>
          selectedIds.includes(item.id)
            ? { ...item, collection: bulkCollection }
            : item
        )
      );

      setSelectedIds([]);
      setMessage(t.moved);
    } catch (err) {
      console.error("Error moving media:", err);
      setMessage(t.moveError);
    } finally {
      setMoving(false);
    }
  }

  function renderPreview(item: MediaItem) {
    if (item.resource_type === "image") {
      return (
        <img
          src={item.url}
          alt={item.name}
          className="max-h-[65vh] max-w-full rounded-xl object-contain"
        />
      );
    }

    if (item.resource_type === "video") {
      return (
        <video
          src={item.url}
          poster={item.thumbnail_url}
          controls
          playsInline
          autoPlay
          className="max-h-[65vh] w-full rounded-xl bg-black"
        />
      );
    }

    return (
      <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-[#171725] p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-pink-500/15 p-3 text-pink-300">
            <Music size={28} />
          </div>
          <div className="min-w-0">
            <p className="truncate font-semibold">{item.name}</p>
            <p className="text-sm text-white/40">{item.format}</p>
          </div>
        </div>
        <audio src={item.url} controls className="w-full" />
      </div>
    );
  }

  function mediaIcon(item: MediaItem) {
    if (item.resource_type === "image") return <FileImage size={18} />;
    if (item.resource_type === "video") return <FileVideo size={18} />;
    return <FileAudio size={18} />;
  }

  return (
    <main className="min-h-screen bg-[#090910] px-4 py-5 text-white sm:px-7 sm:py-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-pink-500/15 p-3 text-pink-300">
              <Heart size={25} />
            </div>
            <div>
              <p className="text-lg font-bold">Carlos & Miu</p>
              <p className="text-xs text-white/40">Private memories</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Languages size={17} className="text-white/50" />
            <select
              value={language}
              onChange={(event) =>
                setLanguage(event.target.value as Language)
              }
              className="max-w-[125px] rounded-xl border border-white/10 bg-[#171722] px-3 py-2.5 text-sm"
              aria-label="Language"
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
          <p className="mb-2 text-sm font-semibold tracking-[0.2em] text-pink-300">
            CARLOS & MIU · ADMIN
          </p>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black sm:text-4xl">
                {t.title}
              </h1>
              <p className="mt-2 text-sm text-white/45">
                {t.subtitle}
              </p>
            </div>

            <button
              onClick={loadMedia}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/75 hover:bg-white/10 disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              {t.retry}
            </button>
          </div>
        </section>

        <section className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: t.total, count: counts.all, icon: Folder },
            { label: t.photos, count: counts.image, icon: ImageIcon },
            { label: t.videos, count: counts.video, icon: Video },
            { label: t.audios, count: counts.audio, icon: Music },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-[#14141f] p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs text-white/45">
                    {stat.label}
                  </span>
                  <Icon size={18} className="text-pink-300" />
                </div>
                <p className="text-2xl font-bold">{stat.count}</p>
              </div>
            );
          })}
        </section>

        <section className="mb-5 rounded-2xl border border-white/10 bg-[#14141f] p-3 sm:p-4">
          <div className="relative mb-4">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t.search}
              className="w-full rounded-xl border border-white/10 bg-black/20 py-3 pl-11 pr-4 text-sm outline-none placeholder:text-white/30 focus:border-pink-400/60"
            />
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            {[
              { id: "all", label: t.all },
              { id: "image", label: t.photos },
              { id: "video", label: t.videos },
              { id: "audio", label: t.audios },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setType(tab.id as typeof type)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  type === tab.id
                    ? "border-pink-400 bg-pink-500/15 text-pink-200"
                    : "border-white/10 bg-white/5 text-white/55"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: t.all },
              { id: "Queen", label: t.queen },
              { id: "King", label: t.king },
              { id: "Queen-King", label: t.together },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() =>
                  setCollectionFilter(tab.id as typeof collectionFilter)
                }
                className={`rounded-full px-3 py-2 text-xs transition ${
                  collectionFilter === tab.id
                    ? "bg-white text-black"
                    : "bg-white/5 text-white/55 hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        <section className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-[#14141f] p-3">
          <button
            onClick={toggleAllVisible}
            disabled={filtered.length === 0}
            className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm hover:bg-white/10 disabled:opacity-40"
          >
            {filtered.length > 0 &&
            filtered.every((item) => selectedIds.includes(item.id)) ? (
              <CheckSquare size={17} />
            ) : (
              <Square size={17} />
            )}
            {t.selectAll}
          </button>

          <span className="text-sm text-white/55">
            {selectedIds.length} {t.selected}
          </span>

          {selectedIds.length > 0 && (
            <>
              <select
                value={bulkCollection}
                onChange={(event) =>
                  setBulkCollection(event.target.value as Collection)
                }
                className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#252535] px-3 py-2.5 text-sm"
              >
                <option value="Queen">Queen</option>
                <option value="King">King</option>
                <option value="Queen-King">Queen & King</option>
              </select>

              <button
                onClick={moveSelected}
                disabled={moving}
                className="flex items-center gap-2 rounded-xl bg-pink-500 px-4 py-2.5 text-sm font-semibold hover:bg-pink-400 disabled:opacity-50"
              >
                {moving ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <FolderInput size={16} />
                )}
                {moving ? t.moving : t.move}
              </button>

              <button
                onClick={() => setSelectedIds([])}
                className="rounded-xl border border-white/10 px-3 py-2.5 text-sm text-white/65 hover:bg-white/10"
              >
                {t.deselect}
              </button>
            </>
          )}
        </section>

        {message && (
          <p className="mb-4 rounded-xl border border-pink-400/20 bg-pink-500/10 p-3 text-sm text-pink-200">
            {message}
          </p>
        )}

        {loading ? (
          <div className="flex min-h-64 items-center justify-center gap-3 text-white/50">
            <Loader2 className="animate-spin text-pink-300" />
            {t.loading}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-400/20 bg-red-500/10 p-6 text-center">
            <p className="mb-4 text-red-200">{error}</p>
            <button
              onClick={loadMedia}
              className="rounded-xl bg-white/10 px-4 py-2 text-sm"
            >
              {t.retry}
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#14141f] p-12 text-center">
            <Folder className="mx-auto mb-4 text-pink-300/60" size={38} />
            <p className="text-white/60">{t.empty}</p>
          </div>
        ) : (
          <>
            <div className="mb-4 flex items-center justify-between text-sm text-white/45">
              <span>
                {filtered.length} {t.total.toLowerCase()}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {filtered.map((item) => {
                const isChecked = selectedIds.includes(item.id);

                return (
                  <div
                    key={item.id}
                    className={`group overflow-hidden rounded-2xl border bg-[#14141f] transition ${
                      isChecked
                        ? "border-pink-400 ring-1 ring-pink-400/40"
                        : "border-white/10 hover:border-pink-400/50"
                    }`}
                  >
                    <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-[#20202d]">
                      <button
                        onClick={() => {
                          setSelected(item);
                          setEditing(false);
                          setMessage("");
                        }}
                        className="absolute inset-0 z-0 flex h-full w-full items-center justify-center"
                        aria-label={item.name}
                      >
                        {item.resource_type === "image" ? (
                          <img
                            src={item.url}
                            alt={item.name || t.noName}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                        ) : item.resource_type === "video" ? (
                          <>
                            {item.thumbnail_url ? (
                              <img
                                src={item.thumbnail_url}
                                alt={item.name || t.noName}
                                loading="lazy"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <Video size={38} className="text-white/30" />
                            )}
                            <span className="absolute inset-0 flex items-center justify-center bg-black/20">
                              <span className="rounded-full bg-black/60 p-3">
                                <Play size={22} fill="white" />
                              </span>
                            </span>
                          </>
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-pink-950/60 to-[#20202d]">
                            <Music size={42} className="text-pink-300" />
                            <span className="text-xs text-white/50">
                              {item.format?.toUpperCase()}
                            </span>
                          </div>
                        )}
                      </button>

                      <button
                        onClick={() => toggleSelection(item.id)}
                        className="absolute right-2 top-2 z-10 rounded-lg bg-black/75 p-2 text-pink-200"
                        aria-label={t.select}
                      >
                        {isChecked ? (
                          <CheckSquare size={21} />
                        ) : (
                          <Square size={21} />
                        )}
                      </button>

                      <span className="pointer-events-none absolute left-2 top-2 z-10 rounded-lg bg-black/65 p-2 text-pink-200">
                        {mediaIcon(item)}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setSelected(item);
                        setEditing(false);
                        setMessage("");
                      }}
                      className="block w-full p-3 text-left"
                    >
                      <p className="truncate text-sm font-semibold">
                        {item.name || t.noName}
                      </p>
                      <p className="mt-1 truncate text-xs text-white/40">
                        {item.collection} · {formatSize(item.bytes)}
                      </p>
                      <p className="mt-1 text-[11px] text-white/30">
                        {formatDate(item.created_at)}
                      </p>
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col items-center gap-4 overflow-auto rounded-2xl border border-white/10 bg-[#11111c] p-4 sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-white/10 p-2 hover:bg-white/20"
              aria-label={t.close}
            >
              <X size={20} />
            </button>

            <div className="w-full pr-12">
              <p className="truncate font-semibold">{selected.name}</p>
              <p className="mt-1 text-xs text-white/40">
                {selected.collection} · {selected.format?.toUpperCase()} ·{" "}
                {formatSize(selected.bytes)}
              </p>
            </div>

            <div className="flex w-full items-center justify-center">
              {renderPreview(selected)}
            </div>

            {!editing ? (
              <button
                onClick={() => startEditing(selected)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-pink-500 px-5 py-3 font-semibold text-white hover:bg-pink-400 sm:w-auto"
              >
                <Pencil size={17} />
                {t.edit}
              </button>
            ) : (
              <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-[#191925] p-4">
                <label className="mb-2 block text-sm text-white/60">
                  {t.newName}
                </label>

                <input
                  value={editName}
                  onChange={(event) => setEditName(event.target.value)}
                  maxLength={120}
                  className="mb-4 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-pink-400"
                  placeholder={t.newName}
                />

                <label className="mb-2 block text-sm text-white/60">
                  {t.album}
                </label>

                <select
                  value={editCollection}
                  onChange={(event) =>
                    setEditCollection(event.target.value as Collection)
                  }
                  className="mb-4 w-full rounded-xl border border-white/10 bg-[#252535] px-4 py-3 text-white outline-none"
                >
                  <option value="Queen">Queen</option>
                  <option value="King">King</option>
                  <option value="Queen-King">Queen & King</option>
                </select>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={saveChanges}
                    disabled={saving}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-pink-500 px-4 py-3 font-semibold hover:bg-pink-400 disabled:opacity-50"
                  >
                    {saving ? (
                      <Loader2 size={17} className="animate-spin" />
                    ) : (
                      <Save size={17} />
                    )}
                    {saving ? t.saving : t.save}
                  </button>

                  <button
                    onClick={cancelEditing}
                    disabled={saving}
                    className="rounded-xl border border-white/10 px-4 py-3 text-white/70 hover:bg-white/10"
                  >
                    {t.cancel}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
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
