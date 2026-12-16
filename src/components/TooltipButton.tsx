import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

// A round icon button that shows its name in a tooltip on hover and focus.
// `active` fills it dark and marks it pressed, for buttons that switch
// something on and off or pick one of several options. `outline` makes it
// white with a border, for buttons that sit on the page background.
export function TooltipButton({
  label,
  side,
  active,
  outline,
  onClick,
  children,
}: {
  label: string;
  side: "top" | "right" | "bottom" | "left";
  active?: boolean;
  outline?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <TooltipProvider delayDuration={300}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size="icon"
            variant={outline ? "outline" : "secondary"}
            className={cn(
              "rounded-full",
              active && "bg-primary text-primary-foreground hover:bg-primary/90",
            )}
            aria-label={label}
            aria-pressed={active}
            onClick={onClick}
          >
            {children}
          </Button>
        </TooltipTrigger>
        <TooltipContent side={side}>{label}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
