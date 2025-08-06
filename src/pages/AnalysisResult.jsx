import { useState } from "react";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function AnalysisResult() {
  const { state } = useLocation();
  const { analysis } = state || {};
  const [pdfUrl, setPdfUrl] = useState(null);

  useEffect(() => {
    if (analysis?.data) {
      // Convertir el base64 del PDF a un Blob
      const byteCharacters = atob(analysis.data);
      const byteNumbers = Array.from(byteCharacters, (char) => char.charCodeAt(0));
      const byteArray = new Uint8Array(byteNumbers);
      const pdfBlob = new Blob([byteArray], { type: "application/pdf" });

      // Crear una URL temporal para el visor PDF
      const pdfObjectUrl = URL.createObjectURL(pdfBlob);
      setPdfUrl(pdfObjectUrl);

      // Limpiar URL al desmontar el componente
      return () => URL.revokeObjectURL(pdfObjectUrl);
    }
  }, [analysis]);
  /*
    return (
      <div className="max-w-2xl mx-auto mt-20 p-8 rounded-xl shadow-2xl outline outline-black/5 bg-white">
        <h2 className="text-2xl font-semibold mb-4">Resultados del Análisis</h2>
        <pre className="bg-gray-50 p-4 rounded overflow-auto text-sm">
          {JSON.stringify(analysis, null, 2)}
        </pre>
        <div className="flex justify-center">
          <Link to="/">
          <button className="mt-4 px-4 py-2 text-white rounded bg-blue-500 hover:bg-blue-600 w-32">
            Volver
          </button>
          </Link>
        </div>
      </div>
    );
    */

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 rounded-xl shadow-2xl outline outline-black/5 bg-white">
      <h2 className="text-2xl font-semibold mb-4">Resultados del Análisis</h2>

      {pdfUrl ? (
        <>
          {/* Vista embebida del PDF */}
          <iframe
            src={pdfUrl}
            title="Reporte PDF"
            className="w-full h-[600px] border rounded"
          />

          {/* Botones de acciones */}
          <div className="flex justify-center gap-4 mt-4">
            <a
              href={pdfUrl}
              download="Reporte_Seguridad.pdf"
              className="px-4 py-2 text-white rounded bg-green-500 hover:bg-green-600"
            >
              Descargar PDF
            </a>
            <button
              onClick={() => window.open(pdfUrl, "_blank")}
              className="px-4 py-2 text-white rounded bg-indigo-500 hover:bg-indigo-600"
            >
              Abrir en nueva pestaña
            </button>
          </div>
        </>
      ) : (
        <p className="text-gray-500">Generando vista previa del PDF...</p>
      )}

      <div className="flex justify-center mt-12">
        <Link to="/">
          <button className="px-4 py-2 text-white rounded bg-blue-500 hover:bg-blue-600 w-32">
            Volver
          </button>
        </Link>
      </div>
    </div>
  );
}
