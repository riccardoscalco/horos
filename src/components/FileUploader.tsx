import { type DragEvent, type ChangeEvent, useState } from "react";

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
      className={`w-full h-full flex flex-col items-center justify-center ${
        dragActive ? "bg-ring/10" : "bg-background/30"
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
        tabIndex={0}
        htmlFor="fileInput"
        className="w-fit text-foreground cursor-pointer font-bold p-1 rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            document.getElementById("fileInput")?.click();
          }
        }}
      >
        Choose a file
      </label>
    </div>
  );
};
