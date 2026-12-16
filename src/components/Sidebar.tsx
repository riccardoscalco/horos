import { TransparencyGridIcon } from "@radix-ui/react-icons";
import { PipetteIcon, SprayCanIcon } from "lucide-react";
import { BackgroundUploader } from "./BackgroundUploader";
import { HslColorPicker } from "./HslColorPicker";
import { TooltipButton } from "./TooltipButton";
import { Separator } from "./ui/separator";
import { SliderDemo } from "./ui/slider";

interface Props {
  setColor: React.Dispatch<
    React.SetStateAction<string | [number, number, number]>
  >;
  backgroundColor: [number, number, number] | null;
  setBackgroundColor: React.Dispatch<
    React.SetStateAction<[number, number, number] | null>
  >;
  backgroundNoise: boolean;
  setBackgroundNoise: React.Dispatch<React.SetStateAction<boolean>>;
  setFrameWidth: React.Dispatch<React.SetStateAction<number>>;
  activateEyeDropper: React.Dispatch<React.SetStateAction<boolean>>;
  isEyeDropperActive: boolean;
  setBackgroundUrl: React.Dispatch<React.SetStateAction<string | null>>;
}

const textureButtonClass =
  "rounded-full w-6 h-6 bg-cover bg-center border border-gray-200 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring focus-visible:border-none";

const headingClass = "text-xs font-bold uppercase tracking-wider text-gray-600";

const buttonClass =
  "w-5 h-5 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

export function Sidebar({
  setColor,
  backgroundColor,
  setBackgroundColor,
  setBackgroundNoise,
  backgroundNoise,
  setFrameWidth,
  activateEyeDropper,
  isEyeDropperActive,
  setBackgroundUrl,
}: Props) {
  return (
    <section className="font-mono landscape:w-48 flex landscape:flex-col gap-3">
      <section
        aria-labelledby="frame-heading"
        className="bg-gray-300 flex flex-col gap-3 p-4 rounded-sm portrait:w-48"
      >
        <h2 id="frame-heading" className={headingClass}>
          Frame
        </h2>
        <SliderDemo
          defaultValue={30}
          min={10}
          max={70}
          step={5}
          label="Frame width"
          onValueChange={([value]) => {
            setFrameWidth(value);
          }}
        ></SliderDemo>
        <Separator className="h-px bg-gray-400 opacity-35"></Separator>
        <div className="flex items-center gap-3 justify-between">
          <div className="flex items-center gap-2">
            <button
              className={`bg-black rounded-full ${buttonClass}`}
              aria-label="Black frame"
              onClick={() => setColor([0, 0, 0])}
            ></button>
            <button
              className={`bg-white rounded-full ${buttonClass}`}
              aria-label="White frame"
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
        <Separator className="h-px bg-gray-400 opacity-35"></Separator>
        <div className="flex flex-wrap items-center gap-2">
          <button
            className={textureButtonClass}
            aria-label="Texture wood4"
            style={{
              backgroundImage: "url('/assets/textures/wood4-small.png')",
            }}
            onClick={() => {
              setColor("wood4");
            }}
          ></button>
          <button
            className={textureButtonClass}
            aria-label="Texture wood8"
            style={{
              backgroundImage: "url('/assets/textures/wood8-small.png')",
            }}
            onClick={() => {
              setColor("wood8");
            }}
          ></button>
          <button
            className={textureButtonClass}
            aria-label="Texture wood12"
            style={{
              backgroundImage: "url('/assets/textures/wood12-small.png')",
            }}
            onClick={() => {
              setColor("wood12");
            }}
          ></button>
          <button
            className={textureButtonClass}
            aria-label="Texture wood241"
            style={{
              backgroundImage: "url('/assets/textures/wood241-small.png')",
            }}
            onClick={() => {
              setColor("wood241");
            }}
          ></button>
          <button
            className={textureButtonClass}
            aria-label="Texture wood251"
            style={{
              backgroundImage: "url('/assets/textures/wood251-small.png')",
            }}
            onClick={() => {
              setColor("wood251");
            }}
          ></button>
          <button
            className={textureButtonClass}
            aria-label="Texture wood261"
            style={{
              backgroundImage: "url('/assets/textures/wood261-small.png')",
            }}
            onClick={() => {
              setColor("wood261");
            }}
          ></button>
          <button
            className={textureButtonClass}
            aria-label="Texture wood271"
            style={{
              backgroundImage: "url('/assets/textures/wood271-small.png')",
            }}
            onClick={() => {
              setColor("wood271");
            }}
          ></button>
          <button
            className={textureButtonClass}
            aria-label="Texture wood281"
            style={{
              backgroundImage: "url('/assets/textures/wood281-small.png')",
            }}
            onClick={() => {
              setColor("wood281");
            }}
          ></button>
          <button
            className={textureButtonClass}
            aria-label="Texture wood291"
            style={{
              backgroundImage: "url('/assets/textures/wood291-small.png')",
            }}
            onClick={() => {
              setColor("wood291");
            }}
          ></button>
          <button
            className={textureButtonClass}
            aria-label="Texture wood301"
            style={{
              backgroundImage: "url('/assets/textures/wood301-small.png')",
            }}
            onClick={() => {
              setColor("wood301");
            }}
          ></button>
          <button
            className={textureButtonClass}
            aria-label="Texture wood311"
            style={{
              backgroundImage: "url('/assets/textures/wood311-small.png')",
            }}
            onClick={() => {
              setColor("wood311");
            }}
          ></button>
        </div>
      </section>
      <section
        aria-labelledby="background-heading"
        className="bg-gray-300 p-4 flex flex-col gap-3 rounded-sm portrait:w-48"
      >
        <h2 id="background-heading" className={headingClass}>
          Background
        </h2>
        <div className="flex items-center gap-3 justify-between">
          <div className="flex items-center gap-2">
            <button
              className={`rounded overflow-clip ${buttonClass}`}
              aria-label="Transparent background"
              onClick={() => {
                setBackgroundColor(null);
                setBackgroundUrl(null);
              }}
            >
              <TransparencyGridIcon className="w-full h-full"></TransparencyGridIcon>
            </button>
            <button
              className={`rounded bg-neutral-50 ${buttonClass}`}
              aria-label="Light background"
              onClick={() => {
                setBackgroundColor([240, 0, 98]);
                setBackgroundUrl(null);
              }}
            ></button>
            <button
              className={`rounded bg-neutral-500 ${buttonClass}`}
              aria-label="Dark background"
              onClick={() => {
                setBackgroundColor([240, 0, 45]);
                setBackgroundUrl(null);
              }}
            ></button>
          </div>
          <TooltipButton
            label={backgroundNoise ? "Remove grain texture" : "Add grain texture"}
            side="bottom"
            active={backgroundNoise}
            onClick={() => setBackgroundNoise(!backgroundNoise)}
          >
            <SprayCanIcon />
          </TooltipButton>
        </div>
        <Separator className="h-px bg-gray-400 opacity-35"></Separator>
        <HslColorPicker
          hue={backgroundColor?.[0] ?? 0}
          saturation={backgroundColor?.[1] ?? 50}
          lightness={backgroundColor?.[2] ?? 50}
          onColorChange={([h, s, l]) => {
            setBackgroundColor([h, s, l]);
            setBackgroundUrl(null);
          }}
        ></HslColorPicker>
        <Separator className="h-px bg-gray-400 opacity-35"></Separator>
        <div className="mt-2 w-full h-20 bg-gray-400 rounded flex items-center justify-center">
          <BackgroundUploader setUrl={setBackgroundUrl}></BackgroundUploader>
        </div>
      </section>
    </section>
  );
}
