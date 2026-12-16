import * as Slider from "@radix-ui/react-slider";

interface Props {
  value: number;
  min: number;
  max: number;
  step: number;
  label: string;
  onValueChange: (value: [number]) => void;
}

const thumbStyle =
  "block size-3 rounded-full bg-background border border-input hover:bg-muted focus:shadow-[0_0_0_3px] focus:shadow-ring focus:outline-hidden";

// The slider's name and current value, written above its track. Hidden from
// screen readers, which already get both from the slider itself.
export const SliderLabel = ({
  label,
  value,
}: {
  label: string;
  value: string;
}) => (
  <div
    aria-hidden="true"
    className="flex justify-between text-[11px] text-muted-foreground"
  >
    <span>{label}</span>
    <span className="tabular-nums">{value}</span>
  </div>
);

export const SliderDemo = ({
  value,
  min,
  max,
  step,
  label,
  onValueChange,
}: Props) => (
  <form>
    <SliderLabel label={label} value={String(value)} />
    <Slider.Root
      className="relative flex h-5 w-full touch-none select-none items-center"
      value={[value]}
      min={min}
      max={max}
      step={step}
      onValueChange={onValueChange}
    >
      <Slider.Track className="relative h-1 grow rounded-full bg-muted">
        <Slider.Range className="absolute h-full rounded-full bg-primary" />
      </Slider.Track>
      <Slider.Thumb className={thumbStyle} aria-label={label} />
    </Slider.Root>
  </form>
);
