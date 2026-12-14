"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import {
  Heart, Image as ImageIcon, Video, Music, Search, LogOut, Languages,
  Folder, Loader2, Play, X, RefreshCw, FileImage, FileVideo, FileAudio,
  Pencil, Save, Check, Square, FolderInput, CheckCircle2, AlertCircle,
  ArrowRight, Sparkles, Trash2, Upload,
} from "lucide-react";
import { auth } from "@/lib/firebase";
import { useLanguage } from "../context/LanguageContext";
import AdminGuard from "./AdminGuard";

type MediaType = "image" | "video" | "audio";
type Album = "Queen" | "King" | "Queen-King";
type Language = "es" | "vi" | "en";
type FilterType = "all" | MediaType;
type MediaItem = {
  id: string; public_id: string; name: string; url: string;
  resource_type: MediaType; format: string; width?: number; height?: number;
  duration?: number; bytes: number; created_at: string; folder?: string;
  collection: Album; thumbnail_url?: string;
};

const translations = {
  es: {
    title: "Biblioteca multimedia", subtitle: "Todos vuestros recuerdos en un solo lugar.",
    all: "Todos", photos: "Fotos", videos: "Vídeos", audios: "Audios",
    search: "Buscar por nombre...", queen: "Reina", king: "Rey", together: "Reina y Rey",
    loading: "Cargando recuerdos...", empty: "No hay archivos en esta categoría.",
    error: "No se pudo cargar la biblioteca.", retry: "Volver a cargar", logout: "Cerrar sesión",
    total: "Archivos", close: "Cerrar", noName: "Archivo sin nombre", edit: "Editar archivo",
    save: "Guardar cambios", cancel: "Cancelar", newName: "Nombre del archivo", album: "Álbum",
    saved: "Cambios guardados correctamente.", saveError: "No se pudieron guardar los cambios.",
    saving: "Guardando...", selectAll: "Seleccionar visibles", deselect: "Quitar selección",
    selected: "archivos seleccionados", move: "Mover", moving: "Moviendo...",
    moved: "Los archivos cambiaron de álbum.", moveError: "No se pudo completar el movimiento.",
    moveTo: "Mover a:", currentLocation: "Ubicación actual", destination: "Nueva ubicación", mixed: "Varias ubicaciones", selectionHint: "Selecciona recuerdos para organizarlos",
    preview: "Vista previa",
    success: "Operación completada", visible: "archivos", delete: "Quitar de la biblioteca", deleteSelected: "Quitar seleccionados", confirmDelete: "¿Quieres quitar estos archivos de la biblioteca? Los originales seguirán guardados en Cloudinary.", deleted: "Archivos quitados de la biblioteca.", cancelDelete: "Cancelar",
  },
  vi: {
    title: "Thư viện đa phương tiện", subtitle: "Tất cả kỷ niệm của chúng ta ở một nơi.",
    all: "Tất cả", photos: "Ảnh", videos: "Video", audios: "Âm thanh",
    search: "Tìm theo tên...", queen: "Queen", king: "King", together: "Queen & King",
    loading: "Đang tải kỷ niệm...", empty: "Không có tệp trong danh mục này.",
    error: "Không thể tải thư viện.", retry: "Tải lại", logout: "Đăng xuất",
    total: "Tệp", close: "Đóng", noName: "Tệp không có tên", edit: "Chỉnh sửa tệp",
    save: "Lưu thay đổi", cancel: "Hủy", newName: "Tên tệp", album: "Album",
    saved: "Đã lưu thay đổi.", saveError: "Không thể lưu thay đổi.", saving: "Đang lưu...",
    selectAll: "Chọn các tệp đang hiển thị", deselect: "Bỏ chọn", selected: "tệp đã chọn",
    move: "Chuyển", moving: "Đang chuyển...", moved: "Đã chuyển các tệp sang album mới.",
    moveError: "Không thể chuyển tệp.", moveTo: "Chuyển đến:", currentLocation: "Vị trí hiện tại", destination: "Vị trí mới", mixed: "Nhiều vị trí", selectionHint: "Chọn kỷ niệm để sắp xếp",
    preview: "Xem trước",
    success: "Hoàn tất", visible: "tệp", delete: "Xóa khỏi thư viện", deleteSelected: "Xóa mục đã chọn", confirmDelete: "Bạn có muốn xóa các tệp này khỏi thư viện không? Bản gốc vẫn được lưu trên Cloudinary.", deleted: "Đã xóa tệp khỏi thư viện.", cancelDelete: "Hủy",
  },
  en: {
    title: "Media library", subtitle: "All your memories in one place.", all: "All",
    photos: "Photos", videos: "Videos", audios: "Audio", search: "Search by name...",
    queen: "Queen", king: "King", together: "Queen & King", loading: "Loading memories...",
    empty: "There are no files in this category.", error: "Could not load the library.",
    retry: "Reload", logout: "Log out", total: "Files", close: "Close",
    noName: "Unnamed file", edit: "Edit file", save: "Save changes", cancel: "Cancel",
    newName: "File name", album: "Album", saved: "Changes saved successfully.",
    saveError: "Could not save changes.", saving: "Saving...", selectAll: "Select visible",
    deselect: "Clear selection", selected: "files selected", move: "Move", moving: "Moving...",
    moved: "Files moved to the selected album.", moveError: "Could not complete the move.",
    moveTo: "Move to:", currentLocation: "Current location", destination: "New location", mixed: "Multiple locations", selectionHint: "Select memories to organize them",
    preview: "Preview",
    success: "Completed", visible: "files", delete: "Remove from library", deleteSelected: "Remove selected", confirmDelete: "Remove these files from the library? The originals will remain stored in Cloudinary.", deleted: "Files removed from the library.", cancelDelete: "Cancel",
  },
} as const;

function formatSize(bytes: number) {
  if (!bytes) return "—";
  return bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(0)} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
function formatDate(value: string) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString();
}

function AdminContent() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const lang = (language in translations ? language : "es") as Language;
  const t = translations[lang];
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [type, setType] = useState<FilterType>("all");
  const [collectionFilter, setCollectionFilter] = useState<"all" | Album>("all");
  const [selected, setSelected] = useState<MediaItem | null>(null);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [editCollection, setEditCollection] = useState<Album>("Queen-King");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkCollection, setBulkCollection] = useState<Album>("Queen-King");
  const [saving, setSaving] = useState(false);
  const [moving, setMoving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadAlbum, setUploadAlbum] = useState<Album>("Queen-King");
  const [deleteTargetIds, setDeleteTargetIds] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");
  const fileInputRefs = useRef<Record<MediaType, HTMLInputElement | null>>({
    image: null,
    video: null,
    audio: null,
  });

  async function loadMedia(): Promise<boolean> {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/media", { cache: "no-store" });
      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(data?.error || t.error);
      }

      const files: MediaItem[] = Array.isArray(data.media) ? data.media : [];
      // El servidor ya combina Cloudinary con media_metadata y filtra los ocultos.
      setMedia(files);
      setSelectedIds([]);
      return true;
    } catch (err) {
      console.error("Error loading media:", err);
      setError(err instanceof Error ? err.message : t.error);
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function uploadOneFile(
    file: File,
    expectedType: MediaType,
    album: Album
  ): Promise<{ metadataSaved: boolean; metadataError?: string }> {
    const extension = file.name.split(".").pop()?.toLowerCase() || "";
    const allowed: Record<MediaType, string[]> = {
      image: ["jpg", "jpeg", "png", "webp", "gif", "avif"],
      video: ["mp4", "mov", "webm", "m4v", "avi", "mkv", "mpeg", "mpg", "3gp", "ogv"],
      audio: ["mp3", "m4a", "wav", "aac", "ogg"],
    };

    if (!allowed[expectedType].includes(extension)) {
      throw new Error(`${file.name}: formato de archivo no compatible.`);
    }

    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error("Debes iniciar sesión para subir archivos.");
    }

    const idToken = await currentUser.getIdToken();

    // El servidor firma únicamente timestamp y folder.
    const signatureResponse = await fetch("/api/admin/upload", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${idToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        collection: album,
        mediaType: expectedType,
        extension,
      }),
    });

    const signed = await signatureResponse.json().catch(() => null);

    if (!signatureResponse.ok || !signed?.success) {
      throw new Error(
        signed?.error || `No se pudo preparar la subida de ${file.name}.`
      );
    }

    const expectedResourceType = expectedType === "image" ? "image" : "video";

    if (
      !signed.cloudName ||
      !signed.apiKey ||
      !signed.timestamp ||
      !signed.folder ||
      !signed.signature ||
      signed.resourceType !== expectedResourceType
    ) {
      throw new Error("El servidor devolvió una firma o configuración de Cloudinary no válida.");
    }

    // IMPORTANTE: no añadir parámetros adicionales.
    // La firma del servidor corresponde exactamente a timestamp y folder.
    const cloudinaryForm = new FormData();
    cloudinaryForm.append("file", file);
    cloudinaryForm.append("api_key", String(signed.apiKey));
    cloudinaryForm.append("timestamp", String(signed.timestamp));
    cloudinaryForm.append("folder", String(signed.folder));
    cloudinaryForm.append("signature", String(signed.signature));

    const cloudinaryResult = await new Promise<any>((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      const cloudName = encodeURIComponent(String(signed.cloudName));

      xhr.open(
        "POST",
        `https://api.cloudinary.com/v1_1/${cloudName}/${signed.resourceType}/upload`
      );
      xhr.timeout = 600000;

      xhr.onload = () => {
        let body: any = {};

        try {
          body = JSON.parse(xhr.responseText);
        } catch {
          reject(new Error(`Cloudinary devolvió una respuesta no válida (${xhr.status}).`));
          return;
        }

        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(body);
        } else {
          reject(
            new Error(
              body?.error?.message ||
                `Cloudinary rechazó ${file.name} (${xhr.status}).`
            )
          );
        }
      };

      xhr.onerror = () => reject(new Error(`Error de conexión con Cloudinary al subir ${file.name}. Comprueba la conexión e inténtalo de nuevo.`));
      xhr.onabort = () => reject(new Error(`La subida de ${file.name} fue cancelada.`));
      xhr.ontimeout = () => reject(new Error(`Cloudinary tardó demasiado en recibir ${file.name}. Prueba con un archivo más pequeño.`));
      xhr.send(cloudinaryForm);
    });

    if (!cloudinaryResult?.secure_url || !cloudinaryResult?.public_id || !cloudinaryResult?.asset_id) {
      throw new Error(`Cloudinary no confirmó correctamente la subida de ${file.name}.`);
    }

    // Guardar nombre y álbum en el servidor usando la ruta existente.
    const metadataToken = await currentUser.getIdToken();
    const metadataResponse = await fetch("/api/admin/media", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${metadataToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        asset: {
          id: cloudinaryResult.asset_id,
          name: file.name,
          original_filename: cloudinaryResult.original_filename || file.name,
          public_id: cloudinaryResult.public_id,
          url: cloudinaryResult.secure_url,
          collection: album,
          resource_type: expectedType,
          format: cloudinaryResult.format || extension,
          bytes: cloudinaryResult.bytes || file.size,
          created_at: cloudinaryResult.created_at || new Date().toISOString(),
        },
      }),
    });

    const metadataResult = await metadataResponse.json().catch(() => null);
    if (!metadataResponse.ok || !metadataResult?.success) {
      // Cloudinary ya confirmó el archivo. No debemos tratarlo como una
      // subida fallida ni perderlo: la biblioteca puede recuperarlo desde Cloudinary.
      const metadataError = metadataResult?.error || `No se pudieron guardar los metadatos de ${file.name}.`;
      console.error("Cloudinary upload succeeded, metadata save failed:", metadataError);
      return { metadataSaved: false, metadataError };
    }

    return { metadataSaved: true };
  }

  async function handleUpload(files: File[], expectedType: MediaType) {
    if (uploading || files.length === 0) return;

    const album = uploadAlbum;
    setUploading(true);
    setMessage("");
    setMessageType("");

    let successCount = 0;
    let metadataWarningCount = 0;
    const failures: string[] = [];

    try {
      // Subidas secuenciales: evita conflictos y no bloquea la selección múltiple.
      for (const file of files) {
        try {
          const result = await uploadOneFile(file, expectedType, album);
          successCount += 1;
          if (!result.metadataSaved) metadataWarningCount += 1;
        } catch (err) {
          console.error(`Media upload error (${file.name}):`, err);
          failures.push(
            err instanceof Error ? err.message : `No se pudo subir ${file.name}.`
          );
        }
      }

      if (successCount > 0) {
        setType(expectedType);
        setCollectionFilter(album);

        const refreshed = await loadMedia();

        if (!refreshed) {
          notify(
            `Se subieron ${successCount} archivo(s), pero no se pudo actualizar la biblioteca. Pulsa «Volver a cargar».`,
            "error"
          );
          return;
        }
      }

      if (failures.length === 0 && metadataWarningCount === 0) {
        notify(
          successCount === 1
            ? expectedType === "image"
              ? "Foto subida correctamente."
              : expectedType === "video"
                ? "Vídeo subido correctamente."
                : "Audio subido correctamente."
            : `${successCount} archivos subidos correctamente.`,
          "success"
        );
      } else if (failures.length === 0 && metadataWarningCount > 0) {
        notify(
          `${successCount} archivo(s) llegaron a Cloudinary, pero ${metadataWarningCount} no pudieron guardar sus metadatos. La biblioteca se actualizó; revisa el nombre y el álbum.`,
          "error"
        );
      } else {
        const failureSummary = failures.slice(0, 3).join(" ");
        const remaining = failures.length > 3
          ? ` Y ${failures.length - 3} error(es) más.`
          : "";

        notify(
          `${successCount} de ${files.length} archivos subidos. ${failureSummary}${remaining}`,
          "error"
        );
      }
    } finally {
      setUploading(false);
    }
  }

  useEffect(() => { void loadMedia(); /* load once */ }, []);
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => { setMessage(""); setMessageType(""); }, 4500);
    return () => window.clearTimeout(timer);
  }, [message]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return media.filter((item) => (type === "all" || item.resource_type === type) &&
      (collectionFilter === "all" || item.collection === collectionFilter) &&
      (item.name || "").toLowerCase().includes(q));
  }, [media, type, collectionFilter, search]);
  const counts = useMemo(() => ({
    all: media.length, image: media.filter(x => x.resource_type === "image").length,
    video: media.filter(x => x.resource_type === "video").length,
    audio: media.filter(x => x.resource_type === "audio").length,
  }), [media]);
  const visibleSelectedCount = filtered.filter(x => selectedIds.includes(x.id)).length;
  const allVisibleSelected = filtered.length > 0 && visibleSelectedCount === filtered.length;
  const selectedItems = media.filter((item) => selectedIds.includes(item.id));
  const selectedAlbumCounts = selectedItems.reduce((acc, item) => {
    acc[item.collection] = (acc[item.collection] || 0) + 1;
    return acc;
  }, {} as Partial<Record<Album, number>>);
  const albumName = (album: Album) => album === "Queen" ? t.queen : album === "King" ? t.king : t.together;
  const selectedOrigins = (Object.entries(selectedAlbumCounts) as [Album, number][])
    .map(([album, count]) => `${albumName(album)} (${count})`);
  const selectedOriginLabel = selectedOrigins.length === 0
    ? "—"
    : selectedOrigins.length === 1
      ? selectedOrigins[0]
      : `${t.mixed}: ${selectedOrigins.join(", ")}`;
  const notify = (text: string, kind: "success" | "error") => { setMessage(text); setMessageType(kind); };

  async function logout() { await signOut(auth); router.replace("/admin/login"); }
  function startEditing(item: MediaItem) {
    setSelected(item); setEditName(item.name || ""); setEditCollection(item.collection || "Queen-King");
    setMessage(""); setMessageType(""); setEditing(true);
  }
  async function saveChanges() {
    if (!selected || saving) return;
    const cleanName = editName.trim();
    if (!cleanName) { notify(t.saveError, "error"); return; }
    setSaving(true); setMessage("");
    const updated = { ...selected, name: cleanName, collection: editCollection };
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) throw new Error("Debes iniciar sesión.");
      const token = await currentUser.getIdToken();
      const response = await fetch("/api/admin/media", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ updates: [{ id: selected.id, name: cleanName, collection: editCollection }] }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) throw new Error(result?.error || t.saveError);
      setMedia(prev => prev.map(x => x.id === selected.id ? updated : x));
      setSelected(updated); setEditing(false); notify(t.saved, "success");
    } catch (err) { console.error("Error saving metadata:", err); notify(t.saveError, "error"); }
    finally { setSaving(false); }
  }
  function toggleSelection(id: string) {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }
  function toggleAllVisible() {
    const ids = filtered.map(x => x.id);
    setSelectedIds(prev => allVisibleSelected ? prev.filter(id => !ids.includes(id)) : Array.from(new Set([...prev, ...ids])));
  }
  async function moveSelected() {
    if (!selectedIds.length || moving) return;
    setMoving(true); setMessage(""); setMessageType("");
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) throw new Error("Debes iniciar sesión.");
      const token = await currentUser.getIdToken();
      const response = await fetch("/api/admin/media", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ updates: selectedIds.map(id => ({ id, collection: bulkCollection })) }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) throw new Error(result?.error || t.moveError);
      const ids = new Set(selectedIds);
      setMedia(prev => prev.map(x => ids.has(x.id) ? { ...x, collection: bulkCollection } : x));
      setSelected(prev => prev && ids.has(prev.id) ? { ...prev, collection: bulkCollection } : prev);
      setSelectedIds([]); notify(`${t.moved} (${ids.size})`, "success");
    } catch (err) { console.error("Error moving media:", err); notify(t.moveError, "error"); }
    finally { setMoving(false); }
  }
  function requestDelete(ids: string[]) {
    if (!ids.length || deleting) return;
    setDeleteTargetIds(ids);
  }
  async function removeFromLibrary() {
    if (!deleteTargetIds.length || deleting) return;
    setDeleting(true);
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) throw new Error("Debes iniciar sesión.");
      const token = await currentUser.getIdToken();
      const response = await fetch("/api/admin/media", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ updates: deleteTargetIds.map(id => ({ id, hidden: true })) }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) throw new Error(result?.error || t.moveError);
      const ids = new Set(deleteTargetIds);
      setMedia((prev) => prev.filter((item) => !ids.has(item.id)));
      setSelectedIds((prev) => prev.filter((id) => !ids.has(id)));
      if (selected && ids.has(selected.id)) setSelected(null);
      setDeleteTargetIds([]);
      notify(`${t.deleted} (${ids.size})`, "success");
    } catch (err) {
      console.error("Error removing media from library:", err);
      notify(t.moveError, "error");
    } finally {
      setDeleting(false);
    }
  }

  function preview(item: MediaItem) {
    if (item.resource_type === "image") return <img src={item.url} alt={item.name} className="max-h-[65vh] max-w-full rounded-2xl object-contain" />;
    if (item.resource_type === "video") return <video src={item.url} poster={item.thumbnail_url} controls playsInline className="max-h-[65vh] w-full rounded-2xl bg-black" />;
    return <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-[#171725] p-6"><div className="mb-5 flex items-center gap-3"><Music size={28} className="text-pink-300" /><div className="min-w-0"><p className="truncate font-semibold">{item.name}</p><p className="text-sm text-white/40">{item.format}</p></div></div><audio src={item.url} controls className="w-full" /></div>;
  }
  function itemIcon(item: MediaItem) {
    return item.resource_type === "image" ? <FileImage size={17} /> : item.resource_type === "video" ? <FileVideo size={17} /> : <FileAudio size={17} />;
  }
  const buttonClass = "rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white/70 transition hover:border-pink-400/40";

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#08080e] px-3 py-5 text-white sm:px-6 sm:py-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3"><div className="rounded-2xl border border-pink-400/20 bg-pink-500/10 p-3 text-pink-300"><Heart size={27} /></div><div><p className="text-lg font-bold">Carlos &amp; Miu <span className="text-pink-300">♡</span></p><p className="text-xs text-white/40">{lang === "vi" ? "Kỷ niệm riêng tư" : lang === "en" ? "Private memories" : "Recuerdos privados"}</p></div></div>
          <div className="flex items-center gap-2"><div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2"><Languages size={16} className="text-pink-300" /><select value={lang} onChange={e => setLanguage(e.target.value as Language)} className="max-w-[115px] bg-transparent text-sm outline-none" aria-label="Language"><option className="bg-[#171722]" value="es">Español</option><option className="bg-[#171722]" value="vi">Tiếng Việt</option><option className="bg-[#171722]" value="en">English</option></select></div><button type="button" onClick={logout} className={buttonClass} aria-label={t.logout}><LogOut size={18} /></button></div>
        </header>
        <section className="mb-8"><p className="mb-2 text-xs font-bold tracking-[0.23em] text-pink-300">CARLOS &amp; MIU · ADMINISTRADORES</p><div className="flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-3xl font-black sm:text-5xl">{t.title}</h1><p className="mt-2 text-sm text-white/45">{t.subtitle} <Sparkles className="inline text-pink-300" size={15} /></p></div><div className="flex flex-wrap items-center gap-2">
            <select
              value={uploadAlbum}
              onChange={e => setUploadAlbum(e.target.value as Album)}
              aria-label="Álbum para el nuevo audio"
              className="rounded-xl border border-white/10 bg-[#171722] px-3 py-2.5 text-sm text-white outline-none focus:border-pink-400/60"
            >
              <option value="Queen">{t.queen}</option>
              <option value="King">{t.king}</option>
              <option value="Queen-King">{t.together}</option>
            </select>
            {([
              { type: "image" as const, label: lang === "vi" ? "Tải ảnh lên" : lang === "en" ? "Upload photos" : "Subir fotos", accept: ".jpg,.jpeg,.png,.webp,.gif,.avif,image/*", icon: <ImageIcon size={17} /> },
              { type: "video" as const, label: lang === "vi" ? "Tải video lên" : lang === "en" ? "Upload videos" : "Subir vídeos", accept: ".mp4,.mov,.webm,.m4v,.avi,.mkv,.mpeg,.mpg,.3gp,.ogv,video/*", icon: <Video size={17} /> },
              { type: "audio" as const, label: lang === "vi" ? "Tải âm thanh lên" : lang === "en" ? "Upload audio" : "Subir audio", accept: ".mp3,.m4a,.wav,.aac,.ogg,audio/*", icon: <Music size={17} /> },
            ]).map((uploadOption) => (
              <div key={uploadOption.type}>
                <button
                  type="button"
                  onClick={() => fileInputRefs.current[uploadOption.type]?.click()}
                  disabled={uploading}
                  className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-rose-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-pink-950/30 disabled:cursor-not-allowed disabled:opacity-60`}
                >
                  {uploading ? <Loader2 size={17} className="animate-spin" /> : uploadOption.icon}
                  {uploading ? (lang === "vi" ? "Đang tải..." : lang === "en" ? "Uploading..." : "Subiendo...") : uploadOption.label}
                </button>
                <input
                  ref={(element) => { fileInputRefs.current[uploadOption.type] = element; }}
                  type="file"
                  accept={uploadOption.accept}
                  multiple
                  className="hidden"
                  disabled={uploading}
                  onChange={e => {
                    const files = Array.from(e.currentTarget.files || []);
                    e.currentTarget.value = "";
                    void handleUpload(files, uploadOption.type);
                  }}
                />
              </div>
            ))}
            <button type="button" onClick={() => void loadMedia()} disabled={loading} className={buttonClass}><RefreshCw size={16} className={`mr-2 inline ${loading ? "animate-spin" : ""}`} />{t.retry}</button>
          </div></div></section>
        <section className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">{[{label:t.total,count:counts.all,icon:Folder},{label:t.photos,count:counts.image,icon:ImageIcon},{label:t.videos,count:counts.video,icon:Video},{label:t.audios,count:counts.audio,icon:Music}].map(s => { const Icon=s.icon; return <div key={s.label} className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#171722] to-[#101019] p-4"><div className="mb-2 flex items-center justify-between"><span className="text-xs text-white/45">{s.label}</span><Icon size={20} className="text-pink-300" /></div><p className="text-3xl font-black">{s.count}</p></div>; })}</section>
        <section className="mb-5 rounded-2xl border border-white/10 bg-[#12121c] p-3 sm:p-5">
          <div className="relative mb-4"><Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder={t.search} className="w-full rounded-2xl border border-white/10 bg-black/25 py-3.5 pl-12 pr-4 text-sm outline-none placeholder:text-white/30 focus:border-pink-400/60" /></div>
          <div className="mb-4 flex gap-2 overflow-x-auto pb-1">{[{id:"all",label:t.all,icon:Folder},{id:"image",label:t.photos,icon:ImageIcon},{id:"video",label:t.videos,icon:Video},{id:"audio",label:t.audios,icon:Music}].map(tab => {const Icon=tab.icon; const active=type===tab.id; return <button type="button" key={tab.id} onClick={() => setType(tab.id as FilterType)} className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm ${active ? "border-pink-400/60 bg-pink-600 text-white" : "border-white/10 bg-white/[0.04] text-white/60"}`}><Icon size={16}/>{tab.label}</button>;})}</div>
          <div className="flex gap-2 overflow-x-auto pb-1">{[{id:"all",label:t.all},{id:"Queen",label:t.queen},{id:"King",label:t.king},{id:"Queen-King",label:t.together}].map(tab => <button type="button" key={tab.id} onClick={() => setCollectionFilter(tab.id as "all" | Album)} className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold ${collectionFilter===tab.id ? "border-pink-300 bg-pink-200 text-[#17101a]" : "border-white/10 bg-white/[0.04] text-white/60"}`}>{tab.label}</button>)}</div>
        </section>
        <section className="mb-5 rounded-2xl border border-pink-400/20 bg-[#12121c] p-3 sm:p-4">
          {selectedIds.length > 0 ? (
            <>
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="text-xs font-semibold text-pink-200">
                  <CheckCircle2 size={17} className="mr-2 inline" />
                  {selectedIds.length} {t.selected}
                </div>
                <button type="button" onClick={() => setSelectedIds([])} className="rounded-lg p-2 text-white/50 hover:bg-white/10" aria-label={t.deselect}>
                  <X size={17} />
                </button>
              </div>
              <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">
                <div className="min-w-0 rounded-xl border border-white/10 bg-black/25 p-3">
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-white/40">{t.currentLocation}</p>
                  <p className="truncate text-sm font-semibold text-white">{selectedOriginLabel}</p>
                </div>
                <ArrowRight className="mx-auto hidden text-pink-300 sm:block" size={22} />
                <div className="min-w-0 rounded-xl border border-pink-400/30 bg-pink-500/10 p-3">
                  <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-pink-200">{t.destination}</label>
                  <select value={bulkCollection} onChange={e => setBulkCollection(e.target.value as Album)} className="w-full bg-transparent text-sm font-semibold text-white outline-none">
                    <option className="bg-[#171722]" value="Queen">{t.queen}</option>
                    <option className="bg-[#171722]" value="King">{t.king}</option>
                    <option className="bg-[#171722]" value="Queen-King">{t.together}</option>
                  </select>
                </div>
              </div>
              <button type="button" onClick={(event) => { event.preventDefault(); event.stopPropagation(); void moveSelected(); }} disabled={moving || selectedItems.every(item => item.collection === bulkCollection)} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-pink-500 px-4 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">
                {moving ? <Loader2 size={17} className="animate-spin" /> : <FolderInput size={17} />}
                {moving ? t.moving : t.move}
                {!moving && <ArrowRight size={16} />}
              </button>
              <button type="button" onClick={(event) => { event.preventDefault(); event.stopPropagation(); requestDelete(selectedIds); }} disabled={deleting} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm font-bold text-red-200 disabled:opacity-50">
                <Trash2 size={17} />{t.deleteSelected}
              </button>
            </>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-white/45"><CheckCircle2 size={17} className="mr-2 inline text-pink-300" />{t.selectionHint}</div>
              <button type="button" onClick={toggleAllVisible} disabled={!filtered.length} className={buttonClass}>{allVisibleSelected ? t.deselect : t.selectAll}</button>
            </div>
          )}
        </section>
        {message && <div role="status" className={`mb-5 flex items-center gap-3 rounded-2xl border p-4 ${messageType === "success" ? "border-emerald-400/30 bg-emerald-950/50 text-emerald-100" : "border-red-400/30 bg-red-950/40 text-red-100"}`}>{messageType === "success" ? <CheckCircle2 size={20}/> : <AlertCircle size={20}/>}<p className="flex-1 text-sm">{message}</p><button type="button" onClick={() => {setMessage("");setMessageType("");}}><X size={17}/></button></div>}
        {loading ? <div className="flex min-h-64 items-center justify-center gap-3 text-white/50"><Loader2 className="animate-spin text-pink-300" />{t.loading}</div> : error ? <div className="rounded-2xl border border-red-400/20 bg-red-500/10 p-8 text-center"><AlertCircle className="mx-auto mb-3 text-red-300" size={30}/><p className="mb-4 text-sm text-red-200">{error}</p><button type="button" onClick={() => void loadMedia()} className={buttonClass}>{t.retry}</button></div> : filtered.length === 0 ? <div className="rounded-2xl border border-white/10 bg-[#12121c] p-12 text-center"><Folder className="mx-auto mb-4 text-pink-300/60" size={42}/><p className="text-sm text-white/60">{t.empty}</p></div> : <><div className="mb-4 flex justify-between text-xs text-white/40"><span>{filtered.length} {t.visible}</span>{selectedIds.length > 0 && <span className="text-pink-300">{visibleSelectedCount} / {filtered.length}</span>}</div><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">{filtered.map(item => {const checked=selectedIds.includes(item.id);return <article key={item.id} className={`group overflow-hidden rounded-2xl border bg-[#14141e] ${checked ? "border-pink-400 shadow-[0_0_0_1px_rgba(244,114,182,0.45)]" : "border-white/10"}`}>
          <div className="relative aspect-square overflow-hidden bg-[#20202d]">
            {/* Preview and selection are separate sibling buttons (never nested). */}
            <button type="button" onClick={() => {setSelected(item);setEditing(false);setMessage("");setMessageType("");}} className="absolute inset-0 z-0 flex h-full w-full items-center justify-center" aria-label={`${t.preview}: ${item.name}`}>
              {item.resource_type === "image" ? <img src={item.url} alt={item.name || t.noName} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/> : item.resource_type === "video" ? <>{item.thumbnail_url ? <img src={item.thumbnail_url} alt={item.name || t.noName} loading="lazy" className="h-full w-full object-cover"/> : <div className="flex h-full w-full items-center justify-center"><Video size={40} className="text-white/30"/></div>}<span className="absolute inset-0 flex items-center justify-center bg-black/15"><span className="rounded-full border border-white/20 bg-black/60 p-3 text-white"><Play size={21} fill="white"/></span></span></> : <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-pink-950/70 via-[#241426] to-[#171722]"><Music size={38} className="text-pink-300"/><span className="text-[11px] font-semibold tracking-widest text-white/45">{item.format?.toUpperCase()}</span></div>}
            </button>
            <span className="pointer-events-none absolute left-2 top-2 z-10 rounded-lg border border-white/10 bg-black/65 p-2 text-pink-200">{itemIcon(item)}</span>
            <button type="button" onPointerDown={e => { e.stopPropagation(); }} onClick={e => { e.preventDefault(); e.stopPropagation(); toggleSelection(item.id); }} className={`absolute right-2 top-2 z-20 flex h-10 w-10 touch-manipulation select-none items-center justify-center rounded-xl border backdrop-blur-md ${checked ? "border-pink-300 bg-pink-500 text-white" : "border-white/30 bg-black/75 text-white"}`} aria-label={checked ? t.deselect : t.selectAll} aria-pressed={checked}>{checked ? <Check size={20} strokeWidth={3}/> : <Square size={19}/>}</button>
          </div>
          <div className="p-3"><button type="button" onClick={() => {setSelected(item);setEditing(false);}} className="block w-full text-left"><p className="truncate text-sm font-bold">{item.name || t.noName}</p><p className="mt-1 truncate text-xs text-white/45">{albumName(item.collection)} · {formatSize(item.bytes)}</p><p className="mt-1 text-[10px] text-white/30">{formatDate(item.created_at)}</p></button><button type="button" onClick={() => startEditing(item)} className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] py-2 text-xs text-white/55 hover:border-pink-400/30"><Pencil size={13}/>{t.edit}</button><button type="button" onClick={(event) => { event.preventDefault(); event.stopPropagation(); requestDelete([item.id]); }} className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-red-400/20 bg-red-500/[0.05] py-2 text-xs text-red-200/80 hover:border-red-400/50"><Trash2 size={13}/>{t.delete}</button></div>
        </article>;})}</div></>}
      </div>
      {selected && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6" onClick={() => setSelected(null)}><div className="relative flex max-h-[94vh] w-full max-w-4xl flex-col items-center gap-4 overflow-auto rounded-3xl border border-white/10 bg-[#11111c] p-4 sm:p-6" onClick={e => e.stopPropagation()}><button type="button" onClick={() => setSelected(null)} className="absolute right-3 top-3 z-10 rounded-full border border-white/10 bg-white/10 p-2 text-white/70" aria-label={t.close}><X size={20}/></button><div className="w-full pr-12"><p className="truncate text-lg font-bold">{selected.name}</p><p className="mt-1 text-xs text-white/40">{albumName(selected.collection)} · {selected.format?.toUpperCase()} · {formatSize(selected.bytes)}</p></div><div className="flex min-h-24 w-full items-center justify-center">{preview(selected)}</div>{!editing ? <button type="button" onClick={() => startEditing(selected)} className="flex items-center gap-2 rounded-xl bg-pink-600 px-5 py-3 font-bold"><Pencil size={17}/>{t.edit}</button> : <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-[#191925] p-4"><label className="mb-2 block text-xs text-white/55">{t.newName}</label><input value={editName} onChange={e => setEditName(e.target.value)} maxLength={120} className="mb-4 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none focus:border-pink-400"/><label className="mb-2 block text-xs text-white/55">{t.album}</label><select value={editCollection} onChange={e => setEditCollection(e.target.value as Album)} className="mb-4 w-full rounded-xl border border-white/10 bg-[#252535] px-4 py-3 text-sm"><option value="Queen">{t.queen}</option><option value="King">{t.king}</option><option value="Queen-King">{t.together}</option></select><div className="flex flex-wrap gap-2"><button type="button" onClick={(event) => { event.preventDefault(); event.stopPropagation(); void saveChanges(); }} disabled={saving} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-pink-500 px-4 py-3 text-sm font-bold disabled:opacity-50">{saving ? <Loader2 size={17} className="animate-spin"/> : <Save size={17} />}{saving ? t.saving : t.save}</button><button type="button" onClick={() => setEditing(false)} disabled={saving} className={buttonClass}>{t.cancel}</button></div></div>}</div></div>}
      {deleteTargetIds.length > 0 && <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4" role="dialog" aria-modal="true" aria-labelledby="delete-title"><div className="w-full max-w-md rounded-2xl border border-red-400/30 bg-[#171722] p-5 shadow-2xl"><div className="mb-3 flex items-center gap-3 text-red-300"><Trash2 size={23}/><h2 id="delete-title" className="text-lg font-bold">{t.delete}</h2></div><p className="text-sm leading-6 text-white/70">{t.confirmDelete}</p><p className="mt-2 text-xs text-white/40">{deleteTargetIds.length} {t.visible}</p><div className="mt-5 flex gap-2"><button type="button" onClick={() => setDeleteTargetIds([])} disabled={deleting} className="flex-1 rounded-xl border border-white/10 px-4 py-3 text-sm text-white/70">{t.cancelDelete}</button><button type="button" onClick={(event) => { event.preventDefault(); event.stopPropagation(); void removeFromLibrary(); }} disabled={deleting} className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white disabled:opacity-50">{deleting ? <Loader2 size={17} className="mx-auto animate-spin"/> : t.delete}</button></div></div></div>}
    </main>
  );
}

export default function AdminPage() {
  return <AdminGuard><AdminContent /></AdminGuard>;
}
