import { TransparencyGridIcon } from "@radix-ui/react-icons";
import { Dice5Icon, PipetteIcon } from "lucide-react";
import { BackgroundUploader } from "./BackgroundUploader";
import { HslColorPicker } from "./HslColorPicker";
import { Button } from "./ui/button";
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
  "rounded-full w-6 h-6 bg-cover bg-center border border-gray-200 focus-visible:outline-none focus-visible:ring focus-visible:ring-ring focus-visible:border-none";

const buttonClass =
  "w-5 h-5 focus-visible:outline-none focus-visible:ring focus-visible:ring-ring";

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
      <section className="bg-gray-300 flex flex-col gap-3 p-4 rounded-sm portrait:w-48">
        <SliderDemo
          defaultValue={30}
          min={10}
          max={70}
          step={5}
          onValueChange={([value]) => {
            setFrameWidth(value);
          }}
        ></SliderDemo>
        <Separator className="h-[1px] bg-gray-400 opacity-35"></Separator>
        <div className="flex items-center gap-3 justify-between">
          <div className="flex items-center gap-2">
            <button
              className={`bg-black rounded-full ${buttonClass}`}
              onClick={() => setColor([0, 0, 0])}
            ></button>
            <button
              className={`bg-white rounded-full ${buttonClass}`}
              onClick={() => setColor([255, 255, 255])}
            ></button>
          </div>
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full"
            onClick={() => activateEyeDropper(!isEyeDropperActive)}
          >
            <PipetteIcon />
          </Button>
        </div>
        <Separator className="h-[1px] bg-gray-400 opacity-35"></Separator>
        <div className="flex flex-wrap items-center gap-2">
          <button
            className={textureButtonClass}
            style={{
              backgroundImage: "url('/assets/textures/wood4-small.png')",
            }}
            onClick={() => {
              setColor("wood4");
            }}
          ></button>
          <button
            className={textureButtonClass}
            style={{
              backgroundImage: "url('/assets/textures/wood8-small.png')",
            }}
            onClick={() => {
              setColor("wood8");
            }}
          ></button>
          <button
            className={textureButtonClass}
            style={{
              backgroundImage: "url('/assets/textures/wood12-small.png')",
            }}
            onClick={() => {
              setColor("wood12");
            }}
          ></button>
          <button
            className={textureButtonClass}
            style={{
              backgroundImage: "url('/assets/textures/wood241-small.png')",
            }}
            onClick={() => {
              setColor("wood241");
            }}
          ></button>
          <button
            className={textureButtonClass}
            style={{
              backgroundImage: "url('/assets/textures/wood251-small.png')",
            }}
            onClick={() => {
              setColor("wood251");
            }}
          ></button>
          <button
            className={textureButtonClass}
            style={{
              backgroundImage: "url('/assets/textures/wood261-small.png')",
            }}
            onClick={() => {
              setColor("wood261");
            }}
          ></button>
          <button
            className={textureButtonClass}
            style={{
              backgroundImage: "url('/assets/textures/wood271-small.png')",
            }}
            onClick={() => {
              setColor("wood271");
            }}
          ></button>
          <button
            className={textureButtonClass}
            style={{
              backgroundImage: "url('/assets/textures/wood281-small.png')",
            }}
            onClick={() => {
              setColor("wood281");
            }}
          ></button>
          <button
            className={textureButtonClass}
            style={{
              backgroundImage: "url('/assets/textures/wood291-small.png')",
            }}
            onClick={() => {
              setColor("wood291");
            }}
          ></button>
          <button
            className={textureButtonClass}
            style={{
              backgroundImage: "url('/assets/textures/wood301-small.png')",
            }}
            onClick={() => {
              setColor("wood301");
            }}
          ></button>
          <button
            className={textureButtonClass}
            style={{
              backgroundImage: "url('/assets/textures/wood311-small.png')",
            }}
            onClick={() => {
              setColor("wood311");
            }}
          ></button>
        </div>
      </section>
      <section className="bg-gray-300 p-4 flex flex-col gap-3 rounded-sm portrait:w-48">
        <div className="flex items-center gap-3 justify-between">
          <div className="flex items-center gap-2">
            <button
              className={`rounded overflow-clip ${buttonClass}`}
              onClick={() => {
                setBackgroundColor(null);
                setBackgroundUrl(null);
              }}
            >
              <TransparencyGridIcon className="w-full h-full"></TransparencyGridIcon>
            </button>
            <button
              className={`rounded bg-neutral-50 ${buttonClass}`}
              onClick={() => {
                setBackgroundColor([240, 0, 98]);
                setBackgroundUrl(null);
              }}
            ></button>
            <button
              className={`rounded bg-neutral-500 ${buttonClass}`}
              onClick={() => {
                setBackgroundColor([240, 0, 45]);
                setBackgroundUrl(null);
              }}
            ></button>
          </div>
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full"
            onClick={() => setBackgroundNoise(!backgroundNoise)}
          >
            <Dice5Icon />
          </Button>
        </div>
        <Separator className="h-[1px] bg-gray-400 opacity-35"></Separator>
        <HslColorPicker
          hue={backgroundColor?.[0] ?? 0}
          saturation={backgroundColor?.[1] ?? 50}
          lightness={backgroundColor?.[2] ?? 50}
          onColorChange={([h, s, l]) => {
            setBackgroundColor([h, s, l]);
            setBackgroundUrl(null);
          }}
        ></HslColorPicker>
        <Separator className="h-[1px] bg-gray-400 opacity-35"></Separator>
        <div className="mt-2 w-full h-20 bg-gray-400 rounded flex items-center justify-center">
          <BackgroundUploader setUrl={setBackgroundUrl}></BackgroundUploader>
        </div>
      </section>
    </section>
  );
}
