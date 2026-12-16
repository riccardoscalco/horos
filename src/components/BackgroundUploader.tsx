import { type DragEvent, type ChangeEvent, useState } from "react";
import { ImagePlusIcon } from "lucide-react";

interface Props {
  setUrl: React.Dispatch<React.SetStateAction<string | null>>;
}

export const BackgroundUploader = ({ setUrl }: Props) => {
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
      <input
        type="file"
        onChange={handleFileChange}
        className="hidden"
        id="backgroundInput"
        aria-label="Upload background image"
        accept="image/*" // Ensure only images can be selected
      />
      <label
        tabIndex={0}
        htmlFor="backgroundInput"
        className="w-full h-full flex flex-col items-center justify-center gap-1 text-center cursor-pointer rounded-lg hover:bg-background/60 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            document.getElementById("backgroundInput")?.click();
          }
        }}
      >
        <ImagePlusIcon className="size-5 text-muted-foreground"></ImagePlusIcon>
        <span className="flex flex-col leading-tight">
          <span className="text-xs font-medium text-foreground">
            Upload image
          </span>
          <span className="text-[11px] text-muted-foreground">
            or drop it here
          </span>
        </span>
      </label>
    </div>
  );
};
