import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { ImageIcon } from "lucide-react";
import { useRef, useState } from "react";
import { version } from "../package.json";
import { Canvas } from "./components/Canvas";
import { Controls } from "./components/Controls";
import { DownloadButton } from "./components/DownloadButton";
import { EyeDropper } from "./components/EyeDropper";
import { FileUploader } from "./components/FileUploader";
import { Sidebar } from "./components/Sidebar";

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
  const [isEyeDropperActive, activateEyeDropper] = useState(false);

  const svgRef = useRef<HTMLElement>(null);

  return (
    <>
      <div className="flex portrait:flex-col items-center justify-center w-full h-full gap-5">
        <Controls
          setUrl={setUrl}
          scale={scale}
          setScale={setScale}
          setTranslate={setTranslate}
        ></Controls>
        <div className="flex flex-col gap-2">
          <header className="flex items-center justify-between text-xs text-muted-foreground/70">
            <div className="flex items-center gap-1.5">
              <ImageIcon className="size-3.5" aria-hidden="true" />
              <span className="font-medium">AddaFrame</span>
            </div>
            <div className="flex items-center gap-3">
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
            className={`w-[80vw] h-[80vw] max-w-[80vh] max-h-[80vh] aspect-square chessboard flex items-center justify-center rounded-xl overflow-hidden ${
              url ? "border" : "border-2 border-dashed border-input"
            }`}
          >
            {url ? (
              <div
                className="w-full h-full relative"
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
                  ref={svgRef}
                ></Canvas>
                <DownloadButton ref={svgRef}></DownloadButton>
              </div>
            ) : (
              <FileUploader setUrl={setUrl}></FileUploader>
            )}
          </section>
        </div>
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
        ></Sidebar>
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
