import { useState } from "react";
import FileDropzone from "../components/FileDropzone";
import FileList from "../components/FileList";
import ProgressBar from "../components/ProgressBar";
import uploadService from "../services/uploadService";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [files, setFiles] = useState([]);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  const handleUpload = async () => {
    setVisible(true);
    const result = await uploadService(files, setProgress);
    if (result.success) {
      navigate("/result", { state: { analysis: result.data } });
    }
  };

  const deleteUpload = () => {
    setFiles([]);
    setProgress(0);
    setVisible(false);
  }

  return (
    <div className="max-w-xl mx-auto mt-20 p-8 rounded-xl shadow-2xl outline outline-black/5 bg-white">
      <h1 className="text-2xl font-bold mb-4">Cargar Archivos DLL</h1>
      <FileDropzone onFilesAdded={setFiles} />
      {files.length > 0 && <FileList files={files} />}

      <div className="flex justify-evenly">
        <button onClick={handleUpload} disabled={files.length === 0} className={`mt-4 px-4 py-2 text-white rounded ${files.length === 0
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-blue-500 hover:bg-blue-600"}`}>
          Subir y Analizar
        </button>

        <button onClick={deleteUpload} disabled={files.length === 0} className={`mt-4 px-4 py-2 text-white rounded ${files.length === 0
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-blue-500 hover:bg-blue-600"}`}>
          Borrar Selección
        </button>

      </div>
      {
        visible && (<div className="mt-4">
          <ProgressBar progress={progress} />
        </div>)
      }

    </div>
  );
}
