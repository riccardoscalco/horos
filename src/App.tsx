import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { ImageIcon, LockIcon } from "lucide-react";
import { useRef, useState } from "react";
import { version } from "../package.json";
import { Canvas, type ShadowSide } from "./components/Canvas";
import { Controls } from "./components/Controls";
import { EyeDropper } from "./components/EyeDropper";
import { FileUploader } from "./components/FileUploader";
import { Sidebar } from "./components/Sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./components/ui/tooltip";

function App() {
  const [url, setUrl] = useState<string | null>(null);
  const [backgroundUrl, setBackgroundUrl] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [color, setColor] = useState<[number, number, number] | string>([
    0, 0, 0,
  ]);
  const [backgroundColor, setBackgroundColor] = useState<
    [number, number, number] | null
  >(null);
  const [backgroundNoise, setBackgroundNoise] = useState(false);
  const [frameWidth, setFrameWidth] = useState(30);
  const [shadow, setShadow] = useState<ShadowSide>("left");
  const [isEyeDropperActive, activateEyeDropper] = useState(false);

  const svgRef = useRef<HTMLElement>(null);

  return (
    <>
      <div className="flex portrait:flex-col items-center-safe justify-center-safe w-full h-full portrait:h-auto portrait:min-h-full portrait:py-6 gap-5">
        {/* In landscape a grid puts the panels beside the canvas, under the
            header, so that their tops line up. The panels span a last
            stretchy row, so that however tall they are the tools stay right
            under the canvas. */}
        <div className="flex flex-col gap-2 landscape:grid landscape:grid-cols-[auto_auto] landscape:grid-rows-[auto_auto_auto_1fr] landscape:gap-x-5 landscape:items-start">
          <header className="flex items-center justify-between text-xs text-muted-foreground/70">
            <div className="flex items-center gap-1.5">
              <ImageIcon className="size-3.5" aria-hidden="true" />
              <span className="font-medium">AddaFrame</span>
            </div>
            <div className="flex items-center gap-3">
              <TooltipProvider delayDuration={300}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span
                      tabIndex={0}
                      className="flex items-center gap-1 cursor-default hover:text-foreground transition-colors rounded-sm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <LockIcon className="size-3" aria-hidden="true" />
                      Private by design
                    </span>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="max-w-56">
                    Your images are framed right here in your browser and are
                    never uploaded. The code is open source: check it yourself.
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <span aria-hidden="true" className="h-3 w-px bg-border" />
              <span className="tabular-nums">v{version}</span>
              <span aria-hidden="true" className="h-3 w-px bg-border" />
              <a
                href="https://github.com/riccardoscalco/horos"
                aria-label="Source code on GitHub"
                className="hover:text-foreground transition-colors rounded-sm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <GitHubLogoIcon className="size-3.5" />
              </a>
            </div>
          </header>
          <section
            className={`landscape:col-start-1 w-[80vw] h-[80vw] max-w-[80vh] max-h-[80vh] aspect-square chessboard flex items-center justify-center rounded-xl overflow-hidden ${
              // With an image, the canvas is the only thing inside that takes
              // focus: ring the section when it has it, as buttons are ringed.
              url
                ? "border has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring"
                : "border-2 border-dashed border-input"
            }`}
          >
            {url ? (
              <div
                className="w-full h-full"
                style={{ backgroundImage: "url()" }}
              >
                <Canvas
                  url={url}
                  backgroundUrl={backgroundUrl}
                  scale={scale}
                  translate={translate}
                  setTranslate={setTranslate}
                  color={color}
                  backgroundColor={backgroundColor}
                  backgroundNoise={backgroundNoise}
                  frameWidth={frameWidth}
                  shadow={shadow}
                  isEyeDropperActive={isEyeDropperActive}
                  ref={svgRef}
                ></Canvas>
              </div>
            ) : (
              <FileUploader setUrl={setUrl}></FileUploader>
            )}
          </section>
          {url ? (
            <div className="landscape:col-start-1">
              <Controls
                setUrl={setUrl}
                scale={scale}
                setScale={setScale}
                setTranslate={setTranslate}
                svgRef={svgRef}
              ></Controls>
            </div>
          ) : (
            // Keep the room of the tools, so the layout does not jump when
            // an image is uploaded.
            <div className="landscape:col-start-1 h-9"></div>
          )}
          <div className="landscape:col-start-2 landscape:row-start-2 landscape:row-span-3 portrait:mt-3">
            <Sidebar
              color={color}
              setColor={setColor}
              backgroundUrl={backgroundUrl}
              setBackgroundUrl={setBackgroundUrl}
              backgroundColor={backgroundColor}
              setBackgroundColor={setBackgroundColor}
              backgroundNoise={backgroundNoise}
              setBackgroundNoise={setBackgroundNoise}
              frameWidth={frameWidth}
              setFrameWidth={setFrameWidth}
              isEyeDropperActive={isEyeDropperActive}
              activateEyeDropper={activateEyeDropper}
              shadow={shadow}
              setShadow={setShadow}
            ></Sidebar>
          </div>
        </div>
        {isEyeDropperActive && (
          <EyeDropper
            setColor={
              setColor as React.Dispatch<
                React.SetStateAction<[number, number, number]>
              >
            }
            ref={svgRef}
          ></EyeDropper>
        )}
      </div>
    </>
  );
}

export default App;
