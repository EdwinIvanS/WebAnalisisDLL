export default function FileList({ files }) {
  return (
    <ul className="mt-4 space-y-2">
      {files.map((file, index) => (
        <li key={index} className="bg-gray-100 rounded p-2 text-sm">
          {file.name} ({(file.size / 1024).toFixed(2)} KB)
        </li>
      ))}
    </ul>
  );
}