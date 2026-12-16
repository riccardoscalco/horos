import { type DragEvent, type ChangeEvent, useState } from "react";
import { ImageUpIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";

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
      className={`w-full h-full flex flex-col items-center justify-center gap-4 p-6 text-center transition-colors ${
        dragActive ? "bg-ring/10" : "bg-background/30"
      }`}
    >
      <div className="pointer-events-none size-12 rounded-full bg-background border flex items-center justify-center">
        <ImageUpIcon className="size-6 text-muted-foreground" />
      </div>
      <div className="pointer-events-none flex flex-col gap-1">
        <p className="text-sm font-medium text-foreground">
          Drop your artwork here
        </p>
        <p className="text-xs text-muted-foreground">
          or choose an image from your device
        </p>
      </div>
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
        className={cn(buttonVariants(), "cursor-pointer")}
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
