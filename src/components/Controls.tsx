import {
  LocateFixedIcon,
  ZoomInIcon,
  ZoomOutIcon,
  Trash2Icon,
} from "lucide-react";
import { useSyncExternalStore } from "react";
import { Separator } from "@/components/ui/separator";
import { Button } from "./ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

const portraitQuery = "(orientation: portrait)";

// Buttons sit in a row above the canvas in portrait, in a column beside it
// in landscape: show the tooltip where it does not cover another button.
function useTooltipSide() {
  const isPortrait = useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(portraitQuery);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(portraitQuery).matches,
  );
  return isPortrait ? "bottom" : "right";
}

function ControlButton({
  label,
  side,
  onClick,
  children,
}: {
  label: string;
  side: "bottom" | "right";
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          size="icon"
          variant="secondary"
          className="rounded-full"
          aria-label={label}
          onClick={onClick}
        >
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent side={side}>{label}</TooltipContent>
    </Tooltip>
  );
}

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
  const side = useTooltipSide();
  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex landscape:flex-col gap-2 items-center">
        <ControlButton
          label="Zoom in"
          side={side}
          onClick={() => setScale(scale + 0.1)}
        >
          <ZoomInIcon></ZoomInIcon>
        </ControlButton>
        <ControlButton
          label="Zoom out"
          side={side}
          onClick={() => setScale(scale - 0.1)}
        >
          <ZoomOutIcon></ZoomOutIcon>
        </ControlButton>
        <Separator className="my-3 portrait:h-full portrait:w-px" />
        <ControlButton
          label="Center image"
          side={side}
          onClick={() => setTranslate({ x: 0, y: 0 })}
        >
          <LocateFixedIcon />
        </ControlButton>
        <Separator className="my-3 portrait:h-full portrait:w-px" />
        <ControlButton
          label="Remove image"
          side={side}
          onClick={() => setUrl(null)}
        >
          <Trash2Icon />
        </ControlButton>
      </div>
    </TooltipProvider>
  );
}
