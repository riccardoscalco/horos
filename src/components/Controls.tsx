import {
  LocateFixedIcon,
  ZoomInIcon,
  ZoomOutIcon,
  Trash2Icon,
} from "lucide-react";
import { DownloadButton } from "./DownloadButton";
import { TooltipButton } from "./TooltipButton";

// The tools for the uploaded image, in a row under the canvas: zoom and
// centering on the left, removing and downloading on the right.
export function Controls({
  setUrl,
  scale,
  setScale,
  setTranslate,
  svgRef,
}: {
  setUrl: React.Dispatch<React.SetStateAction<string | null>>;
  scale: number;
  setScale: React.Dispatch<React.SetStateAction<number>>;
  setTranslate: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;
  svgRef: React.RefObject<HTMLElement | null>;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-1">
        <TooltipButton
          label="Zoom out"
          side="bottom"
          outline
          onClick={() => setScale(scale - 0.1)}
        >
          <ZoomOutIcon />
        </TooltipButton>
        <span className="w-10 text-center text-xs tabular-nums text-muted-foreground">
          {Math.round(scale * 100)}%
        </span>
        <TooltipButton
          label="Zoom in"
          side="bottom"
          outline
          onClick={() => setScale(scale + 0.1)}
        >
          <ZoomInIcon />
        </TooltipButton>
        <span aria-hidden="true" className="mx-2 h-5 w-px bg-border" />
        <TooltipButton
          label="Center image"
          side="bottom"
          outline
          onClick={() => setTranslate({ x: 0, y: 0 })}
        >
          <LocateFixedIcon />
        </TooltipButton>
      </div>
      <div className="flex items-center gap-3">
        <TooltipButton
          label="Remove image"
          side="bottom"
          outline
          onClick={() => setUrl(null)}
        >
          <Trash2Icon />
        </TooltipButton>
        <DownloadButton ref={svgRef}></DownloadButton>
      </div>
    </div>
  );
}
