import { DragEvent, ChangeEvent, useState } from "react";

interface Props {
  setUrl: React.Dispatch<React.SetStateAction<string | null>>;
}

export const FileUploader = ({ setUrl }: Props) => {
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file !== undefined) {
      setUrl(URL.createObjectURL(file));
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
      setUrl(URL.createObjectURL(file));
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`w-full h-full flex flex-col justify-center text-center  bg-opacity-30 ${
        dragActive ? "bg-blue-100" : "bg-white"
      }`}
    >
      <p>Drag a file here or click to choose one.</p>
      <input
        type="file"
        onChange={handleFileChange}
        className="hidden"
        id="fileInput"
        accept="image/*" // Ensure only images can be selected
      />
      <label
        htmlFor="fileInput"
        className="text-slate-900 cursor-pointer block font-bold"
      >
        Choose a file
      </label>
    </div>
  );
};
