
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
  writeBatch,
} from "firebase/firestore";

import {
  Heart, Image as ImageIcon, Video, Music, Search, LogOut,
  Languages, Folder, Loader2, Play, X, RefreshCw,
  FileImage, FileVideo, FileAudio, Pencil, Save,
  Check, Square, FolderInput, CheckCircle2, AlertCircle,
  ArrowRight, Sparkles,
} from "lucide-react";

import { auth, db } from "@/lib/firebase";
import { useLanguage } from "../context/LanguageContext";
import AdminGuard from "./AdminGuard";

type MediaType = "image" | "video" | "audio";
type Collection = "Queen" | "King" | "Queen-King";
type Language = "es" | "vi" | "en";
type FilterType = "all" | MediaType;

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
    all: "Todos", photos: "Fotos", videos: "Vídeos", audios: "Audios",
    search: "Buscar por nombre...", queen: "Reina", king: "Rey",
    together: "Reina y Rey", loading: "Cargando recuerdos...",
    empty: "No hay archivos en esta categoría.",
    error: "No se pudo cargar la biblioteca.",
    retry: "Volver a cargar", logout: "Cerrar sesión",
    total: "Archivos", close: "Cerrar", noName: "Archivo sin nombre",
    edit: "Editar archivo", save: "Guardar cambios", cancel: "Cancelar",
    newName: "Nombre del archivo", album: "Álbum",
    saved: "Cambios guardados correctamente.",
    saveError: "No se pudieron guardar los cambios.",
    saving: "Guardando...", selectAll: "Seleccionar visibles",
    deselect: "Quitar selección", selected: "archivos seleccionados",
    move: "Mover", moving: "Moviendo...",
    moved: "Los archivos cambiaron de álbum.",
    moveError: "No se pudo completar el movimiento.",
    moveTo: "Mover a:", visible: "archivos",
    success: "Operación completada",
    selectionHint: "Selecciona recuerdos para organizarlos",
    preview: "Vista previa",
  },
  vi: {
    title: "Thư viện đa phương tiện",
    subtitle: "Tất cả kỷ niệm của chúng ta ở một nơi.",
    all: "Tất cả", photos: "Ảnh", videos: "Video", audios: "Âm thanh",
    search: "Tìm theo tên...", queen: "Queen", king: "King",
    together: "Queen & King", loading: "Đang tải kỷ niệm...",
    empty: "Không có tệp trong danh mục này.",
    error: "Không thể tải thư viện.", retry: "Tải lại",
    logout: "Đăng xuất", total: "Tệp", close: "Đóng",
    noName: "Tệp không có tên", edit: "Chỉnh sửa tệp",
    save: "Lưu thay đổi", cancel: "Hủy", newName: "Tên tệp",
    album: "Album", saved: "Đã lưu thay đổi.",
    saveError: "Không thể lưu thay đổi.", saving: "Đang lưu...",
    selectAll: "Chọn các tệp đang hiển thị", deselect: "Bỏ chọn",
    selected: "tệp đã chọn", move: "Chuyển", moving: "Đang chuyển...",
    moved: "Đã chuyển các tệp sang album mới.",
    moveError: "Không thể chuyển tệp.", moveTo: "Chuyển đến:",
    visible: "tệp", success: "Hoàn tất",
    selectionHint: "Chọn kỷ niệm để sắp xếp", preview: "Xem trước",
  },
  en: {
    title: "Media library",
    subtitle: "All your memories in one place.",
    all: "All", photos: "Photos", videos: "Videos", audios: "Audio",
    search: "Search by name...", queen: "Queen", king: "King",
    together: "Queen & King", loading: "Loading memories...",
    empty: "There are no files in this category.",
    error: "Could not load the library.", retry: "Reload",
    logout: "Log out", total: "Files", close: "Close",
    noName: "Unnamed file", edit: "Edit file",
    save: "Save changes", cancel: "Cancel", newName: "File name",
    album: "Album", saved: "Changes saved successfully.",
    saveError: "Could not save changes.", saving: "Saving...",
    selectAll: "Select visible", deselect: "Clear selection",
    selected: "files selected", move: "Move", moving: "Moving...",
    moved: "Files moved to the selected album.",
    moveError: "Could not complete the move.", moveTo: "Move to:",
    visible: "files", success: "Completed",
    selectionHint: "Select memories to organize them", preview: "Preview",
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
  const [type, setType] = useState<FilterType>("all");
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
  const [messageType, setMessageType] =
    useState<"success" | "error" | "">("");

  async function loadMedia() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/media", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      if (!data.success) {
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

      setMedia(
        files.map((file) => {
          const saved = metadata.get(file.id);
          return {
            ...file,
            name: saved?.name || file.name,
            collection: saved?.collection || file.collection,
          };
        })
      );

      setSelectedIds([]);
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

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [message]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    return media.filter((item) => {
      const matchesType =
        type === "all" || item.resource_type === type;
      const matchesAlbum =
        collectionFilter === "all" ||
        item.collection === collectionFilter;
      const matchesSearch = (item.name || "")
        .toLowerCase()
        .includes(term);

      return matchesType && matchesAlbum && matchesSearch;
    });
  }, [media, search, type, collectionFilter]);

  const counts = useMemo(() => ({
    all: media.length,
    image: media.filter((item) => item.resource_type === "image").length,
    video: media.filter((item) => item.resource_type === "video").length,
    audio: media.filter((item) => item.resource_type === "audio").length,
  }), [media]);

  const visibleSelectedCount = filtered.filter((item) =>
    selectedIds.includes(item.id)
  ).length;

  const allVisibleSelected =
    filtered.length > 0 &&
    visibleSelectedCount === filtered.length;

  function showMessage(text: string, kind: "success" | "error") {
    setMessage(text);
    setMessageType(kind);
  }

  async function logout() {
    await signOut(auth);
    router.replace("/admin/login");
  }

  function openPreview(item: MediaItem) {
    setSelected(item);
    setEditing(false);
    setMessage("");
    setMessageType("");
  }

  function startEditing(item: MediaItem) {
    setSelected(item);
    setEditName(item.name || "");
    setEditCollection(item.collection || "Queen-King");
    setEditing(true);
    setMessage("");
    setMessageType("");
  }

  function cancelEditing() {
    setEditing(false);
    setMessage("");
    setMessageType("");
  }

  async function saveChanges() {
    if (!selected || saving) return;

    const cleanName = editName.trim();

    if (!cleanName) {
      showMessage(t.saveError, "error");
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
      showMessage(t.saved, "success");
    } catch (err) {
      console.error("Error saving metadata:", err);
      showMessage(t.saveError, "error");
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
    const ids = filtered.map((item) => item.id);

    if (allVisibleSelected) {
      setSelectedIds((previous) =>
        previous.filter((id) => !ids.includes(id))
      );
    } else {
      setSelectedIds((previous) =>
        Array.from(new Set([...previous, ...ids]))
      );
    }
  }

  async function moveSelected() {
    if (!selectedIds.length || moving) return;

    setMoving(true);
    setMessage("");
    setMessageType("");

    try {
      const batch = writeBatch(db);

      selectedIds.forEach((id) => {
        batch.set(
          doc(db, "media_metadata", id),
          {
            collection: bulkCollection,
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      });

      await batch.commit();

      const movedIds = new Set(selectedIds);

      setMedia((previous) =>
        previous.map((item) =>
          movedIds.has(item.id)
            ? { ...item, collection: bulkCollection }
            : item
        )
      );

      if (selected && movedIds.has(selected.id)) {
        setSelected({ ...selected, collection: bulkCollection });
      }

      setSelectedIds([]);
      showMessage(`${t.moved} (${movedIds.size})`, "success");
    } catch (err) {
      console.error("Error moving media:", err);
      showMessage(t.moveError, "error");
    } finally {
      setMoving(false);
    }
  }

  function albumName(album: Collection) {
    if (album === "Queen") return t.queen;
    if (album === "King") return t.king;
    return t.together;
  }

  function mediaIcon(item: MediaItem) {
    if (item.resource_type === "image") return <FileImage size={17} />;
    if (item.resource_type === "video") return <FileVideo size={17} />;
    return <FileAudio size={17} />;
  }

  function renderPreview(item: MediaItem) {
    if (item.resource_type === "image") {
      return (
        <img
          src={item.url}
          alt={item.name}
          className="max-h-[65vh] max-w-full rounded-2xl object-contain"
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
          className="max-h-[65vh] w-full rounded-2xl bg-black"
        />
      );
    }

    return (
      <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-[#171725] p-6">
        <div className="mb-5 flex items-center gap-3">
          <Music size={28} className="text-pink-300" />
          <div className="min-w-0">
            <p className="truncate font-semibold">{item.name}</p>
            <p className="text-sm text-white/40">{item.format}</p>
          </div>
        </div>
        <audio src={item.url} controls className="w-full" />
      </div>
    );
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#08080e] px-3 py-5 text-white sm:px-6 sm:py-8">
      <div className="mx-auto max-w-7xl">

        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-pink-400/20 bg-pink-500/10 p-3 text-pink-300 shadow-[0_0_25px_rgba(236,72,153,0.12)]">
              <Heart size={27} />
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight">
                Carlos & Miu <span className="text-pink-300">♡</span>
              </p>
              <p className="text-xs text-white/40">
                {language === "vi" ? "Kỷ niệm riêng tư" :
                 language === "en" ? "Private memories" :
                 "Recuerdos privados"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
              <Languages size={16} className="text-pink-300" />
              <select
                value={language}
                onChange={(event) =>
                  setLanguage(event.target.value as Language)
                }
                className="max-w-[115px] bg-transparent text-sm outline-none"
                aria-label="Language"
              >
                <option className="bg-[#171722]" value="es">Español</option>
                <option className="bg-[#171722]" value="vi">Tiếng Việt</option>
                <option className="bg-[#171722]" value="en">English</option>
              </select>
            </div>

            <button
              type="button"
              onClick={logout}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-white/65 hover:text-pink-300"
              aria-label={t.logout}
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <section className="mb-8">
          <p className="mb-2 text-xs font-bold tracking-[0.23em] text-pink-300 sm:text-sm">
            CARLOS & MIU · ADMINISTRADORES
          </p>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
                {t.title}
              </h1>
              <p className="mt-2 text-sm text-white/45 sm:text-base">
                {t.subtitle} <Sparkles className="inline text-pink-300" size={15} />
              </p>
            </div>

            <button
              type="button"
              onClick={loadMedia}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/70 hover:border-pink-400/30 disabled:opacity-40"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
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
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#171722] to-[#101019] p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs text-white/45">{stat.label}</span>
                  <Icon size={20} className="text-pink-300" />
                </div>
                <p className="text-3xl font-black">{stat.count}</p>
              </div>
            );
          })}
        </section>

        <section className="mb-5 rounded-2xl border border-white/10 bg-[#12121c] p-3 sm:p-5">
          <div className="relative mb-4">
            <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t.search}
              className="w-full rounded-2xl border border-white/10 bg-black/25 py-3.5 pl-12 pr-4 text-sm outline-none placeholder:text-white/30 focus:border-pink-400/60"
            />
          </div>

          <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
            {[
              { id: "all", label: t.all, icon: Folder },
              { id: "image", label: t.photos, icon: ImageIcon },
              { id: "video", label: t.videos, icon: Video },
              { id: "audio", label: t.audios, icon: Music },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = type === tab.id;
              return (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => setType(tab.id as FilterType)}
                  className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm ${
                    active
                      ? "border-pink-400/60 bg-pink-600 text-white"
                      : "border-white/10 bg-white/[0.04] text-white/60"
                  }`}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {[
              { id: "all", label: t.all },
              { id: "Queen", label: t.queen },
              { id: "King", label: t.king },
              { id: "Queen-King", label: t.together },
            ].map((tab) => (
              <button
                type="button"
                key={tab.id}
                onClick={() => setCollectionFilter(tab.id as "all" | Collection)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold ${
                  collectionFilter === tab.id
                    ? "border-pink-300 bg-pink-200 text-[#17101a]"
                    : "border-white/10 bg-white/[0.04] text-white/60"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {selectedIds.length > 0 ? (
          <section className="sticky top-2 z-30 mb-5 rounded-2xl border border-pink-400/40 bg-[#21101f]/95 p-3 shadow-xl backdrop-blur-xl sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-pink-500">
                  <Check size={17} />
                </div>
                <div>
                  <p className="text-sm font-bold">
                    {selectedIds.length} {t.selected}
                  </p>
                  <p className="text-[11px] text-white/45">{t.selectionHint}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="rounded-full p-2 text-white/55 hover:bg-white/10"
                aria-label={t.deselect}
              >
                <X size={19} />
              </button>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-white/10 bg-black/25 px-3">
                <Folder size={17} className="text-pink-300" />
                <span className="text-xs text-white/55">{t.moveTo}</span>
                <select
                  value={bulkCollection}
                  onChange={(event) => setBulkCollection(event.target.value as Collection)}
                  className="min-w-0 flex-1 bg-transparent py-3 text-sm font-semibold text-white outline-none"
                >
                  <option className="bg-[#171722]" value="Queen">{t.queen}</option>
                  <option className="bg-[#171722]" value="King">{t.king}</option>
                  <option className="bg-[#171722]" value="Queen-King">{t.together}</option>
                </select>
              </div>

              <button
                type="button"
                onClick={moveSelected}
                disabled={moving}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-pink-500 px-6 py-3 text-sm font-bold disabled:opacity-50"
              >
                {moving ? <Loader2 size={17} className="animate-spin" /> : <FolderInput size={17} />}
                {moving ? t.moving : t.move}
                {!moving && <ArrowRight size={16} />}
              </button>
            </div>

            <div className="mt-3 flex justify-between border-t border-white/10 pt-3">
              <button type="button" onClick={toggleAllVisible} className="text-xs text-white/60">
                {allVisibleSelected ? t.deselect : t.selectAll}
              </button>
              <span className="text-xs text-white/40">{albumName(bulkCollection)}</span>
            </div>
          </section>
        ) : (
          <section className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#12121c] p-3">
            <div className="flex items-center gap-2 text-xs text-white/45">
              <CheckCircle2 size={17} className="text-pink-300" />
              {t.selectionHint}
            </div>
            <button
              type="button"
              onClick={toggleAllVisible}
              disabled={!filtered.length}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-white/70 disabled:opacity-40"
            >
              <Square size={16} />
              {t.selectAll}
            </button>
          </section>
        )}

        {message && (
          <div
            role="status"
            className={`mb-5 flex items-start gap-3 rounded-2xl border p-4 ${
              messageType === "success"
                ? "border-emerald-400/30 bg-emerald-950/50 text-emerald-100"
                : "border-red-400/30 bg-red-950/40 text-red-100"
            }`}
          >
            {messageType === "success"
              ? <CheckCircle2 size={21} className="mt-0.5 shrink-0 text-emerald-400" />
              : <AlertCircle size={21} className="mt-0.5 shrink-0 text-red-400" />}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold">
                {messageType === "success" ? t.success : "Error"}
              </p>
              <p className="mt-1 text-xs opacity-80">{message}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setMessage("");
                setMessageType("");
              }}
              aria-label={t.close}
            >
              <X size={17} />
            </button>
          </div>
        )}

        {loading ? (
          <div className="flex min-h-64 items-center justify-center gap-3 text-white/50">
            <Loader2 className="animate-spin text-pink-300" />
            {t.loading}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-400/20 bg-red-500/10 p-8 text-center">
            <AlertCircle className="mx-auto mb-3 text-red-300" size={30} />
            <p className="mb-4 text-sm text-red-200">{error}</p>
            <button type="button" onClick={loadMedia} className="rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold">
              {t.retry}
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#12121c] p-12 text-center">
            <Folder className="mx-auto mb-4 text-pink-300/60" size={42} />
            <p className="text-sm text-white/60">{t.empty}</p>
          </div>
        ) : (
          <>
            <div className="mb-4 flex items-center justify-between text-xs text-white/40">
              <span>{filtered.length} {t.visible}</span>
              {selectedIds.length > 0 && (
                <span className="text-pink-300">
                  {visibleSelectedCount} / {filtered.length}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
              {filtered.map((item) => {
                const isChecked = selectedIds.includes(item.id);

                return (
                  <article
                    key={item.id}
                    className={`group overflow-hidden rounded-2xl border bg-[#14141e] transition ${
                      isChecked
                        ? "border-pink-400 ring-2 ring-pink-400/30"
                        : "border-white/10 hover:border-pink-400/40"
                    }`}
                  >
                    <div className="relative aspect-square overflow-hidden bg-[#20202d]">
                      {item.resource_type === "image" ? (
                        <button
                          type="button"
                          onClick={() => openPreview(item)}
                          className="absolute inset-0 h-full w-full"
                        >
                          <img
                            src={item.url}
                            alt={item.name || t.noName}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                        </button>
                      ) : item.resource_type === "video" ? (
                        <button
                          type="button"
                          onClick={() => openPreview(item)}
                          className="absolute inset-0 flex h-full w-full items-center justify-center"
                        >
                          {item.thumbnail_url ? (
                            <img
                              src={item.thumbnail_url}
                              alt={item.name || t.noName}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <Video size={40} className="text-white/30" />
                          )}
                          <span className="absolute inset-0 flex items-center justify-center bg-black/20">
                            <span className="rounded-full bg-black/60 p-3">
                              <Play size={22} fill="white" />
                            </span>
                          </span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openPreview(item)}
                          className="absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-pink-950/70 via-[#241426] to-[#171722]"
                        >
                          <Music size={42} className="text-pink-300" />
                          <span className="text-[11px] font-semibold tracking-widest text-white/45">
                            {item.format?.toUpperCase()}
                          </span>
                        </button>
                      )}

                      <span className="pointer-events-none absolute left-2 top-2 z-10 rounded-lg border border-white/10 bg-black/65 p-2 text-pink-200">
                        {mediaIcon(item)}
                      </span>

                      <button
                        type="button"
                        onClick={(event) => {
                          event.preventDefault();
                          event.stopPropagation();
                          toggleSelection(item.id);
                        }}
                        aria-pressed={isChecked}
                        aria-label={isChecked ? t.deselect : t.selectAll}
                        className={`absolute right-3 top-3 z-20 flex h-11 w-11 touch-manipulation items-center justify-center rounded-xl border-2 shadow-lg ${
                          isChecked
                            ? "border-pink-300 bg-pink-500 text-white"
                            : "border-white/50 bg-black/80 text-white"
                        }`}
                      >
                        {isChecked
                          ? <Check size={23} strokeWidth={3} />
                          : <Square size={22} />}
                      </button>
                    </div>

                    <div className="p-3">
                      <p className="truncate text-sm font-bold">
                        {item.name || t.noName}
                      </p>
                      <p className="mt-1 truncate text-xs text-white/45">
                        {albumName(item.collection)} · {formatSize(item.bytes)}
                      </p>
                      <p className="mt-1 text-[10px] text-white/30">
                        {formatDate(item.created_at)}
                      </p>
                      <button
                        type="button"
                        onClick={() => startEditing(item)}
                        className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] py-2 text-xs font-medium text-white/65 hover:border-pink-400/30 hover:text-pink-200"
                      >
                        <Pencil size={13} />
                        {t.edit}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-4xl flex-col items-center gap-4 overflow-auto rounded-3xl border border-white/10 bg-[#11111c] p-4 shadow-2xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-3 top-3 z-10 rounded-full border border-white/10 bg-white/10 p-2 text-white/70 hover:bg-white/20"
              aria-label={t.close}
            >
              <X size={20} />
            </button>

            <div className="w-full pr-12">
              <p className="truncate text-lg font-bold">{selected.name}</p>
              <p className="mt-1 text-xs text-white/40">
                {albumName(selected.collection)} · {selected.format?.toUpperCase()} · {formatSize(selected.bytes)}
              </p>
            </div>

            <div className="flex min-h-24 w-full items-center justify-center">
              {renderPreview(selected)}
            </div>

            {!editing ? (
              <button
                type="button"
                onClick={() => startEditing(selected)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-pink-500 px-5 py-3 font-bold text-white sm:w-auto"
              >
                <Pencil size={17} />
                {t.edit}
              </button>
            ) : (
              <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-[#191925] p-4 sm:p-5">
                <label className="mb-2 block text-xs font-semibold text-white/55">
                  {t.newName}
                </label>

                <input
                  value={editName}
                  onChange={(event) => setEditName(event.target.value)}
                  maxLength={120}
                  className="mb-4 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-pink-400"
                  placeholder={t.newName}
                />

                <label className="mb-2 block text-xs font-semibold text-white/55">
                  {t.album}
                </label>

                <select
                  value={editCollection}
                  onChange={(event) => setEditCollection(event.target.value as Collection)}
                  className="mb-4 w-full rounded-xl border border-white/10 bg-[#252535] px-4 py-3 text-sm text-white outline-none focus:border-pink-400"
                >
                  <option className="bg-[#171722]" value="Queen">{t.queen}</option>
                  <option className="bg-[#171722]" value="King">{t.king}</option>
                  <option className="bg-[#171722]" value="Queen-King">{t.together}</option>
                </select>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={saveChanges}
                    disabled={saving}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-pink-500 px-4 py-3 text-sm font-bold hover:bg-pink-400 disabled:opacity-50"
                  >
                    {saving ? <Loader2 size={17} className="animate-spin" /> : <Save size={17} />}
                    {saving ? t.saving : t.save}
                  </button>

                  <button
                    type="button"
                    onClick={cancelEditing}
                    disabled={saving}
                    className="rounded-xl border border-white/10 px-4 py-3 text-sm text-white/70 hover:bg-white/10"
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
