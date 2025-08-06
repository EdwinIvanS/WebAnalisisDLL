import apiClient from "./apiClient";

export default async function uploadService(files, onProgress) {
  const formData = new FormData();
  files.forEach(file => formData.append("files", file));
/*
  for (let pair of formData.entries()) {
    console.log(pair[0], pair[1]);
  }
    */

  try {
    const response = await apiClient.post("/upload/dll", formData, {
      onUploadProgress: (event) => {
        const progress = Math.round((event.loaded * 100) / event.total);
        onProgress(progress);
      }
    });
    
    return new Promise((resolve) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        onProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          //resolve({ success: true, data: { issues: [], recommendation: "Sin problemas críticos." } });
          resolve({ success: true, data:  response.data });
        }
      }, 200);
    });
  } catch (error) {
    console.error("Error al subir archivos:", error);
    return { success: false, error: error.response?.data || "Error desconocido" };
  }
}