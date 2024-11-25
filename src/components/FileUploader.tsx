import { useState } from "react";
import { DragEvent, ChangeEvent } from "react";

const FileUploader = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file !== undefined) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  return (
    <div className="w-full h-full border-dashed border border-slate-900">
      {!previewUrl && (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`w-full h-full flex flex-col justify-center text-center  bg-opacity-30 ${
            dragActive ? "bg-blue-100" : "bg-white"
          }`}
        >
          <p>Trascina un file qui o fai clic per sceglierne uno</p>
          <input
            type="file"
            onChange={handleFileChange}
            className="hidden"
            id="fileInput"
            accept="image/*" // Ensure only images can be selected
          />
          <label
            htmlFor="fileInput"
            className="text-blue-600 cursor-pointer block"
          >
            Scegli un file
          </label>
        </div>
      )}
      {previewUrl && (
        <div className="flex items-center justify-center w-full h-full">
          <img
            src={previewUrl}
            alt="Anteprima immagine"
            className="max-w-[80%] max-h-[80%]"
          />
        </div>
      )}
    </div>
  );
};

export default FileUploader;
