import { MarginIcon } from "@radix-ui/react-icons";
import { ZoomInIcon, ZoomOutIcon, Trash2Icon } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Button } from "./ui/button";

export function Controls({
  setUrl,
  scale,
  setScale,
  setTranslate,
}: {
  setUrl: React.Dispatch<React.SetStateAction<string | null>>;
  scale: number;
  setScale: React.Dispatch<React.SetStateAction<number>>;
  setTranslate: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;
}) {
  return (
    <div className="flex landscape:flex-col gap-2 items-center">
      <Button
        size="icon"
        variant="secondary"
        className="rounded-full"
        aria-label="Zoom in"
        onClick={() => setScale(scale + 0.1)}
      >
        <ZoomInIcon></ZoomInIcon>
      </Button>
      <Button
        size="icon"
        variant="secondary"
        className="rounded-full"
        aria-label="Zoom out"
        onClick={() => setScale(scale - 0.1)}
      >
        <ZoomOutIcon></ZoomOutIcon>
      </Button>
      <Separator className="my-3 portrait:h-full portrait:w-px" />
      <Button
        size="icon"
        variant="secondary"
        className="rounded-full"
        aria-label="Center image"
        onClick={() => setTranslate({ x: 0, y: 0 })}
      >
        <MarginIcon strokeWidth={0.3} stroke={"black"} />
      </Button>
      <Separator className="my-3 portrait:h-full portrait:w-px" />
      <Button
        size="icon"
        variant="secondary"
        className="rounded-full"
        aria-label="Remove image"
        onClick={() => setUrl(null)}
      >
        <Trash2Icon />
      </Button>
    </div>
  );
}
