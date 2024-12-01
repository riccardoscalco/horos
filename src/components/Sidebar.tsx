import { Button } from "./ui/button";
import { SliderDemo } from "./ui/slider";
import { PipetteIcon } from "lucide-react";

interface Props {
  setColor: React.Dispatch<React.SetStateAction<[number, number, number]>>;
  setFrameWidth: React.Dispatch<React.SetStateAction<number>>;
  activateEyeDropper: React.Dispatch<React.SetStateAction<boolean>>;
  isEyeDropperActive: boolean;
}

export function Sidebar({
  setColor,
  setFrameWidth,
  activateEyeDropper,
  isEyeDropperActive,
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
      <section className="bg-gray-300 flex items-center gap-3 p-4 rounded-sm justify-between">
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
      </section>
    </section>
  );
}
