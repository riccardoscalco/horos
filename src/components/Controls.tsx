import {
  ZoomOutIcon,
  ZoomInIcon,
  ReloadIcon,
  BorderSplitIcon,
} from "@radix-ui/react-icons";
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
    <div className="flex flex-col gap-2">
      <Button
        size="icon"
        variant="secondary"
        className="rounded-full"
        onClick={() => setUrl(null)}
      >
        <ReloadIcon />
      </Button>
      <Separator className="my-3" />
      <Button
        size="icon"
        variant="secondary"
        className="rounded-full"
        onClick={() => setScale(scale + 0.1)}
      >
        <ZoomInIcon></ZoomInIcon>
      </Button>
      <Button
        size="icon"
        variant="secondary"
        className="rounded-full"
        onClick={() => setScale(scale - 0.1)}
      >
        <ZoomOutIcon></ZoomOutIcon>
      </Button>
      <Separator className="my-3" />
      <Button
        size="icon"
        variant="secondary"
        className="rounded-full"
        onClick={() => setTranslate({ x: 0, y: 0 })}
      >
        <BorderSplitIcon />
      </Button>
    </div>
  );
}
