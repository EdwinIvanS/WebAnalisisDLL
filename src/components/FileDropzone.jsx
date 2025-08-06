import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

export default function FileDropzone({ onFilesAdded }) {

  const onDrop = useCallback((acceptedFiles) => {
    const dllFiles = acceptedFiles.filter(file => file.name.toLowerCase().endsWith('.dll'));

    if (dllFiles.length !== acceptedFiles.length) {
      alert('Solo se permiten archivos con extensión .dll');
    }

    if (dllFiles.length > 0) {
      onFilesAdded(dllFiles); // Solo pasar archivos válidos
    }
  }, [onFilesAdded]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: {
      'application/octet-stream': ['.dll'],
    } });

  return (
    <div {...getRootProps()} className="border-2 border-dashed border-blue-400 rounded-lg p-6 text-center cursor-pointer hover:bg-blue-50">
      <input {...getInputProps()} />
      {
        isDragActive ? <p>Suelta los archivos aquí...</p> : <p>Arrastra y suelta tus archivos .dll aquí, o haz clic para seleccionar</p>
      }
    </div>
  );
}