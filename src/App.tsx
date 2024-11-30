import { useState } from "react";
import { Controls } from "./components/Controls";
import { Canvas } from "./components/Canvas";
import { FileUploader } from "./components/FileUploader";
import { SliderDemo } from "./components/ui/slider";

function App() {
  const [url, setUrl] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [color, setColor] = useState<[number, number, number]>([0, 0, 0]);
  const [frameWidth, setFrameWidth] = useState(30);

  return (
    <>
      <div className="flex items-center justify-center w-full h-full gap-5">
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
          <section className="bg-gray-300 flex items-center gap-3 p-4 rounded-sm">
            <button
              className="rounded-full bg-black w-5 h-5"
              onClick={() => setColor([0, 0, 0])}
            ></button>
            <button
              className="rounded-full bg-white w-5 h-5"
              onClick={() => setColor([255, 255, 255])}
            ></button>
          </section>
        </section>
        <section className="w-[80vw] h-[80vw] max-w-[80vh] max-h-[80vh] aspect-square chessboard flex items-center justify-center border-dashed border border-slate-900">
          {url ? (
            <Canvas
              url={url}
              scale={scale}
              translate={translate}
              setTranslate={setTranslate}
              color={color}
              frameWidth={frameWidth}
            ></Canvas>
          ) : (
            <FileUploader setUrl={setUrl}></FileUploader>
          )}
        </section>
        <Controls
          setUrl={setUrl}
          scale={scale}
          setScale={setScale}
          setTranslate={setTranslate}
        ></Controls>
      </div>
    </>
  );
}

export default App;
