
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
    setError(`${t.error} ${failed}`);
  }
}
