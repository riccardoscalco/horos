import { Button } from "./ui/button";
import { SliderDemo } from "./ui/slider";
import { PipetteIcon, Dice5Icon } from "lucide-react";
import { TransparencyGridIcon } from "@radix-ui/react-icons";
import { Separator } from "./ui/separator";
import { HslColorPicker } from "./HslColorPicker";
import { BackgroundUploader } from "./BackgroundUploader";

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
    <section className="font-mono w-48 flex flex-col gap-3">
      <section className="bg-gray-300 p-4 rounded-sm">
        <SliderDemo
          defaultValue={30}
          min={10}
          max={70}
          step={5}
          onValueChange={([value]) => {
            setFrameWidth(value);
          }}
        ></SliderDemo>
      </section>
      <section className="bg-gray-300 flex flex-col gap-3 p-4 rounded-sm">
        <div className="flex items-center gap-3 justify-between">
          <div className="flex items-center gap-2">
            <button
              className="rounded-full bg-black w-5 h-5"
              onClick={() => setColor([0, 0, 0])}
            ></button>
            <button
              className="rounded-full bg-white w-5 h-5"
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
        <div className="flex items-center gap-2">
          <button
            className="rounded-full w-8 h-8 bg-cover bg-center"
            style={{
              backgroundImage: "url('./src/assets/textures/wood4-small.png')",
            }}
            onClick={() => {
              setColor("wood4");
            }}
          ></button>
          {/* <button
            className="rounded-full w-8 h-8 bg-cover bg-center"
            style={{
              backgroundImage: "url('./src/assets/textures/wood7-small.png')",
            }}
            onClick={() => {
              setColor("wood7");
            }}
          ></button> */}
          <button
            className="rounded-full w-8 h-8 bg-cover bg-center"
            style={{
              backgroundImage: "url('./src/assets/textures/wood5-small.png')",
            }}
            onClick={() => {
              setColor("wood5");
            }}
          ></button>
          <button
            className="rounded-full w-8 h-8 bg-cover bg-center"
            style={{
              backgroundImage: "url('./src/assets/textures/wood6-small.png')",
            }}
            onClick={() => {
              setColor("wood6");
            }}
          ></button>
        </div>
      </section>
      <section className="bg-gray-300 p-4 flex flex-col gap-3 rounded-sm">
        <div className="flex items-center gap-3 justify-between">
          <div className="flex items-center gap-2">
            <button
              className="rounded w-5 h-5 overflow-clip"
              onClick={() => {
                setBackgroundColor(null);
                setBackgroundUrl(null);
              }}
            >
              <TransparencyGridIcon className="w-full h-full"></TransparencyGridIcon>
            </button>
            <button
              className="rounded bg-neutral-50 w-5 h-5"
              onClick={() => {
                setBackgroundColor([240, 0, 98]);
                setBackgroundUrl(null);
              }}
            ></button>
            <button
              className="rounded bg-neutral-500 w-5 h-5"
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
