import { TransparencyGridIcon } from "@radix-ui/react-icons";
import { PaletteIcon, PipetteIcon } from "lucide-react";
import { hexToHsl, hslToHex } from "@/lib/color";
import { cn } from "@/lib/utils";
import { BackgroundUploader } from "./BackgroundUploader";
import type { ShadowSide } from "./Canvas";
import { TooltipButton } from "./TooltipButton";
import { Separator } from "./ui/separator";
import { SliderDemo } from "./ui/slider";

interface Props {
  color: [number, number, number] | string;
  setColor: React.Dispatch<
    React.SetStateAction<string | [number, number, number]>
  >;
  backgroundUrl: string | null;
  backgroundColor: [number, number, number] | null;
  setBackgroundColor: React.Dispatch<
    React.SetStateAction<[number, number, number] | null>
  >;
  backgroundNoise: boolean;
  setBackgroundNoise: React.Dispatch<React.SetStateAction<boolean>>;
  frameWidth: number;
  setFrameWidth: React.Dispatch<React.SetStateAction<number>>;
  activateEyeDropper: React.Dispatch<React.SetStateAction<boolean>>;
  isEyeDropperActive: boolean;
  setBackgroundUrl: React.Dispatch<React.SetStateAction<string | null>>;
  shadow: ShadowSide;
  setShadow: React.Dispatch<React.SetStateAction<ShadowSide>>;
}

const textures = [
  "wood4",
  "wood8",
  "wood12",
  "wood241",
  "wood251",
  "wood261",
  "wood271",
  "wood281",
  "wood291",
  "wood301",
  "wood311",
];

const LIGHT_BACKGROUND: [number, number, number] = [240, 0, 98];
const DARK_BACKGROUND: [number, number, number] = [240, 0, 45];

const panelClass =
  "bg-card text-card-foreground border rounded-xl overflow-hidden flex flex-col gap-3 p-4 portrait:flex-1 portrait:min-w-0";

// A light gray band across the top of the panel, edge to edge.
const headingClass =
  "-mx-4 -mt-4 px-4 py-1.5 bg-muted border-b text-[11px] font-medium uppercase tracking-wider text-muted-foreground";

const textureButtonClass =
  "rounded-full w-6 h-6 bg-cover bg-center focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

const subheadingClass = "text-xs font-normal text-muted-foreground";

const buttonClass =
  "w-5 h-5 border border-input focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

const selectedClass = "outline-2 outline-offset-2 outline-primary";

const shadowSides: [ShadowSide, string][] = [
  ["left", "Shadow on the left"],
  ["top", "Shadow on top"],
  ["bottom", "Shadow at the bottom"],
  ["right", "Shadow on the right"],
];

// Where the shadow strip sits, centered against one side of the square.
const shadowStrips: Record<ShadowSide, React.SVGProps<SVGRectElement>> = {
  left: { x: 1, y: 4.5, width: 2.5, height: 7 },
  top: { x: 4.5, y: 1, width: 7, height: 2.5 },
  bottom: { x: 4.5, y: 12.5, width: 7, height: 2.5 },
  right: { x: 12.5, y: 4.5, width: 2.5, height: 7 },
};

// A frame, drawn as a square, with its shadow falling on one side.
function ShadowIcon({ side }: { side: ShadowSide }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <rect {...shadowStrips[side]} rx={1} fill="currentColor" opacity={0.4} />
      <rect
        x={4.25}
        y={4.25}
        width={7.5}
        height={7.5}
        rx={1}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
      />
    </svg>
  );
}

const isSameColor = (
  a: [number, number, number] | string | null,
  b: [number, number, number],
) => Array.isArray(a) && a.every((value, i) => value === b[i]);

export function Sidebar({
  color,
  setColor,
  backgroundUrl,
  backgroundColor,
  setBackgroundColor,
  // setBackgroundNoise, (grain switch hidden)
  // backgroundNoise,
  frameWidth,
  setFrameWidth,
  activateEyeDropper,
  isEyeDropperActive,
  setBackgroundUrl,
  shadow,
  setShadow,
}: Props) {
  // An uploaded background image hides the color swatches' choice.
  const isBackground = (value: [number, number, number] | null) =>
    !backgroundUrl &&
    (value === null ? backgroundColor === null : isSameColor(backgroundColor, value));
  // Any color that is not one of the preset swatches came from the color input.
  const isCustomBackground =
    !backgroundUrl &&
    backgroundColor !== null &&
    !isSameColor(backgroundColor, LIGHT_BACKGROUND) &&
    !isSameColor(backgroundColor, DARK_BACKGROUND);

  return (
    <section className="landscape:w-48 portrait:w-[80vw] portrait:max-w-[80vh] flex landscape:flex-col gap-3">
      <section aria-labelledby="frame-heading" className={panelClass}>
        <h2 id="frame-heading" className={headingClass}>
          Frame
        </h2>
        <SliderDemo
          value={frameWidth}
          min={10}
          max={70}
          step={5}
          label="Width"
          onValueChange={([value]) => {
            setFrameWidth(value);
          }}
        ></SliderDemo>
        <Separator className="h-px bg-border"></Separator>
        <div className="flex flex-col gap-2">
          <h3 className={subheadingClass}>Color</h3>
          <div className="flex items-center gap-3 justify-between">
            <div className="flex items-center gap-2">
              <button
                className={cn(
                  "bg-black rounded-full",
                  buttonClass,
                  "w-6 h-6",
                  "border-black",
                  isSameColor(color, [0, 0, 0]) && selectedClass,
                )}
                aria-label="Black frame"
                aria-pressed={isSameColor(color, [0, 0, 0])}
                onClick={() => setColor([0, 0, 0])}
              ></button>
              <button
                className={cn(
                  "bg-white rounded-full",
                  buttonClass,
                  "w-6 h-6",
                  isSameColor(color, [255, 255, 255]) && selectedClass,
                )}
                aria-label="White frame"
                aria-pressed={isSameColor(color, [255, 255, 255])}
                onClick={() => setColor([255, 255, 255])}
              ></button>
            </div>
            <TooltipButton
              label={
                isEyeDropperActive ? "Stop picking color" : "Pick color from image"
              }
              side="bottom"
              active={isEyeDropperActive}
              onClick={() => activateEyeDropper(!isEyeDropperActive)}
            >
              <PipetteIcon />
            </TooltipButton>
          </div>
        </div>
        <Separator className="h-px bg-border"></Separator>
        <div className="flex flex-col gap-2">
          <h3 className={subheadingClass}>Texture</h3>
          <div className="flex flex-wrap items-center gap-2">
            {textures.map((texture) => (
              <button
                key={texture}
                className={cn(
                  textureButtonClass,
                  color === texture && selectedClass,
                )}
                aria-label={`Texture ${texture}`}
                aria-pressed={color === texture}
                style={{
                  backgroundImage: `url('/assets/textures/${texture}-small.png')`,
                }}
                onClick={() => {
                  setColor(texture);
                }}
              ></button>
            ))}
          </div>
        </div>
        <Separator className="h-px bg-border"></Separator>
        <div
          role="group"
          aria-labelledby="shadow-heading"
          className="flex flex-col gap-2"
        >
          <h3 id="shadow-heading" className={subheadingClass}>
            Shadow
          </h3>
          {/* Four round buttons do not fit side by side in a portrait panel. */}
          <div className="flex items-center justify-between portrait:grid portrait:grid-cols-2 portrait:justify-items-center portrait:gap-2">
            {shadowSides.map(([side, label]) => (
              <TooltipButton
                key={side}
                label={label}
                side="bottom"
                active={shadow === side}
                onClick={() => setShadow(side)}
              >
                <ShadowIcon side={side} />
              </TooltipButton>
            ))}
          </div>
        </div>
      </section>
      <section aria-labelledby="background-heading" className={panelClass}>
        <h2 id="background-heading" className={headingClass}>
          Background
        </h2>
        <div className="flex flex-col gap-2">
          <h3 className={subheadingClass}>Color</h3>
          <div className="flex items-center gap-3 justify-between">
            <div className="flex items-center gap-2">
              <button
                className={cn(
                  "rounded-md overflow-clip",
                  buttonClass,
                  isBackground(null) && selectedClass,
                )}
                aria-label="Transparent background"
                aria-pressed={isBackground(null)}
                onClick={() => {
                  setBackgroundColor(null);
                  setBackgroundUrl(null);
                }}
              >
                <TransparencyGridIcon className="w-full h-full"></TransparencyGridIcon>
              </button>
              <button
                className={cn(
                  "rounded-md bg-neutral-50",
                  buttonClass,
                  isBackground(LIGHT_BACKGROUND) && selectedClass,
                )}
                aria-label="Light background"
                aria-pressed={isBackground(LIGHT_BACKGROUND)}
                onClick={() => {
                  setBackgroundColor(LIGHT_BACKGROUND);
                  setBackgroundUrl(null);
                }}
              ></button>
              <button
                className={cn(
                  "rounded-md bg-neutral-500",
                  buttonClass,
                  "border-neutral-500",
                  isBackground(DARK_BACKGROUND) && selectedClass,
                )}
                aria-label="Dark background"
                aria-pressed={isBackground(DARK_BACKGROUND)}
                onClick={() => {
                  setBackgroundColor(DARK_BACKGROUND);
                  setBackgroundUrl(null);
                }}
              ></button>
              {/* An invisible native color input over the swatch opens the
                  browser's color picker; the swatch shows the picked color. */}
              <label
                className={cn(
                  "relative flex items-center justify-center rounded-md bg-neutral-50 text-muted-foreground has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring",
                  buttonClass,
                  isCustomBackground && selectedClass,
                )}
                style={
                  isCustomBackground && backgroundColor
                    ? { backgroundColor: hslToHex(backgroundColor) }
                    : undefined
                }
              >
                {!isCustomBackground && <PaletteIcon className="size-3.5" />}
                <input
                  type="color"
                  aria-label="Custom background color"
                  className="absolute inset-0 size-full cursor-pointer opacity-0"
                  value={backgroundColor ? hslToHex(backgroundColor) : "#808080"}
                  onChange={(event) => {
                    setBackgroundColor(hexToHsl(event.target.value));
                    setBackgroundUrl(null);
                  }}
                />
              </label>
            </div>
          </div>
        </div>
        {/* Grain is hidden for now: it makes the exported PNG very heavy.
        <Separator className="h-px bg-border"></Separator>
        <button
          type="button"
          role="switch"
          aria-checked={backgroundNoise}
          onClick={() => setBackgroundNoise(!backgroundNoise)}
          className="flex items-center justify-between w-full text-xs text-muted-foreground rounded-md focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
        >
          <span>Grain</span>
          <span
            className={cn(
              "relative h-4 w-7 rounded-full transition-colors",
              backgroundNoise ? "bg-primary" : "bg-input",
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 left-0.5 size-3 rounded-full bg-background transition-transform",
                backgroundNoise && "translate-x-3",
              )}
            />
          </span>
        </button>
        */}
        <Separator className="h-px bg-border"></Separator>
        <div className="mt-2 w-full h-[70px] bg-muted rounded-lg flex items-center justify-center overflow-hidden">
          <BackgroundUploader setUrl={setBackgroundUrl}></BackgroundUploader>
        </div>
      </section>
    </section>
  );
}
