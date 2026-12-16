import * as Slider from "@radix-ui/react-slider";
import { useMemo } from "react";

type Prop = {
  hue: number;
  saturation: number;
  lightness: number;
  onColorChange: (value: [number, number, number]) => void;
};

export const HslColorPicker = ({
  hue,
  saturation,
  lightness,
  onColorChange,
}: Prop) => {
  // Memoized gradients to update when hue changes
  const saturationGradient = useMemo(
    () => `linear-gradient(to right, ${saturationSeries(hue, 10)})`,
    [hue]
  );
  const lightnessGradient = useMemo(
    () => `linear-gradient(to right, ${lightnessSeries(hue, 10)})`,
    [hue]
  );

  const thumbStyle =
    "block size-3 rounded-full bg-gray-100 shadow-[0_2px_10px] shadow-gray-400 hover:bg-gray-200 focus:shadow-[0_0_0_3px] focus:shadow-ring focus:outline-hidden";

  return (
    <form>
      {/* Hue Slider */}
      <Slider.Root
        className="relative flex h-5 w-full touch-none select-none items-center"
        value={[hue]}
        min={0}
        max={360}
        step={1}
        onValueChange={([h]) => onColorChange([h, saturation, lightness])}
      >
        <Slider.Track
          className="relative h-[4px] grow rounded-full"
          style={{
            background: `linear-gradient(to right, ${hueSeries(12)})`,
          }}
        ></Slider.Track>
        <Slider.Thumb className={thumbStyle} aria-label="Hue" />
      </Slider.Root>

      {/* Saturation Slider */}
      <Slider.Root
        className="relative flex h-5 w-full touch-none select-none items-center"
        value={[saturation]}
        min={0}
        max={100}
        step={1}
        onValueChange={([s]) => onColorChange([hue, s, lightness])}
      >
        <Slider.Track
          className="relative h-[4px] grow rounded-full"
          style={{ background: saturationGradient }}
        ></Slider.Track>
        <Slider.Thumb className={thumbStyle} aria-label="Saturation" />
      </Slider.Root>

      {/* Lightness Slider */}
      <Slider.Root
        className="relative flex h-5 w-full touch-none select-none items-center"
        value={[lightness]}
        min={0}
        max={100}
        step={1}
        onValueChange={([l]) => onColorChange([hue, saturation, l])}
      >
        <Slider.Track
          className="relative h-[4px] grow rounded-full"
          style={{ background: lightnessGradient }}
        ></Slider.Track>
        <Slider.Thumb className={thumbStyle} aria-label="Lightness" />
      </Slider.Root>
    </form>
  );
};

// Helper functions for gradients
function hueSeries(N: number): string {
  return [...Array(N + 1).keys()]
    .map((i) => `hsl(${(i * 360) / N}, 100%, 50%)`)
    .join(", ");
}

function saturationSeries(hue: number, N: number): string {
  return [...Array(N + 1).keys()]
    .map((i) => `hsl(${hue}, ${(i * 100) / N}%, 50%)`)
    .join(", ");
}

function lightnessSeries(hue: number, N: number): string {
  return [...Array(N + 1).keys()]
    .map((i) => `hsl(${hue}, 100%, ${(i * 100) / N}%)`)
    .join(", ");
}
