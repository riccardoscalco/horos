import * as Slider from "@radix-ui/react-slider";

interface Props {
  defaultValue: number;
  min: number;
  max: number;
  step: number;
  onValueChange: (value: [number]) => void;
}

const thumbStyle =
  "block size-3 rounded-full bg-gray-100 shadow-[0_2px_10px] shadow-gray-400 hover:bg-gray-200 focus:shadow-[0_0_0_5px] focus:shadow-ring focus:outline-none";

export const SliderDemo = ({
  defaultValue,
  min,
  max,
  step,
  onValueChange,
}: Props) => (
  <form>
    <Slider.Root
      className="relative flex h-5 w-full touch-none select-none items-center"
      defaultValue={[defaultValue]}
      min={min}
      max={max}
      step={step}
      onValueChange={onValueChange}
    >
      <Slider.Track className="relative h-[3px] grow rounded-full bg-gray-700">
        <Slider.Range className="absolute h-full rounded-full bg-white" />
      </Slider.Track>
      <Slider.Thumb
        className={thumbStyle}
        // className="block size-4 rounded-[10px] bg-white shadow-[0_2px_10px] shadow-gray-400 hover:bg-violet-300 focus:shadow-[0_0_0_5px] focus:shadow-gray-500 focus:outline-none"
        aria-label="Volume"
      />
    </Slider.Root>
  </form>
);
