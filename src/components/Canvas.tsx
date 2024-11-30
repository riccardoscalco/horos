import { useState, useEffect, useRef, useMemo } from "react";
import domtoimage from "dom-to-image-more";
import { DownloadIcon } from "@radix-ui/react-icons";
import { Button } from "./ui/button";

interface Props {
  url: string;
  scale: number;
  translate: { x: number; y: number };
  setTranslate: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;
  color: [number, number, number];
  frameWidth: number;
}

const WIDTH = 1200;
const HEIGHT = 1200;
const MARGIN = 150;

const viewBox = {
  width: WIDTH,
  height: HEIGHT,
};

export const Canvas = ({
  url,
  scale,
  translate,
  setTranslate,
  color,
  frameWidth,
}: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const [imageSize, setImageSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [containerSize, setContainerSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [isPanning, setIsPanning] = useState(false);
  const [start, setStart] = useState({ x: 0, y: 0 });

  const startPanning = (x: number, y: number): void => {
    setIsPanning(true);
    setStart({ x: x - translate.x, y: y - translate.y });
  };

  const updatePanning = (x: number, y: number): void => {
    if (!isPanning) return;
    setTranslate({
      x: x - start.x,
      y: y - start.y,
    });
  };

  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    e.preventDefault();
    startPanning(e.clientX, e.clientY);
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    updatePanning(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  const handleTouchStart = (e: React.TouchEvent<SVGSVGElement>) => {
    e.preventDefault(); // Prevent scrolling or pinch zoom.
    const touch = e.touches[0]; // Use the first touch point.
    startPanning(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent<SVGSVGElement>) => {
    e.preventDefault();
    const touch = e.touches[0];
    updatePanning(touch.clientX, touch.clientY);
  };

  const handleTouchEnd = (e: React.TouchEvent<SVGSVGElement>) => {
    handleMouseUp();
  };

  const rescaledImageSize = useMemo(
    () =>
      imageSize
        ? getRescaledImageSize(imageSize, viewBox, MARGIN)
        : { width: 0, height: 0 },
    [imageSize]
  );

  const handleImageLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const img = event.currentTarget;
    setImageSize({ width: img.naturalWidth, height: img.naturalHeight });
  };

  function downloadPng() {
    if (svgRef.current) {
      domtoimage
        .toPng(svgRef.current, {
          width: containerSize?.width ? containerSize.width * 4 : WIDTH,
          height: containerSize?.height ? containerSize.height * 4 : HEIGHT,
        })
        .then(function (dataUrl: string) {
          var link = document.createElement("a");
          link.download = "out.png";
          link.href = dataUrl;
          link.click();
        })
        .catch(function (error: unknown) {
          console.error("oops, something went wrong!", error);
        });
    }
  }

  useEffect(() => {
    const updateContainerSize = () => {
      if (containerRef.current) {
        const { offsetWidth, offsetHeight } = containerRef.current;
        setContainerSize({ width: offsetWidth, height: offsetHeight });
      }
    };

    updateContainerSize();

    // Update size on window resize
    window.addEventListener("resize", updateContainerSize);
    return () => window.removeEventListener("resize", updateContainerSize);
  }, [containerRef]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex items-center justify-center relative"
    >
      {!imageSize && (
        // Hidden image to calculate dimensions before rendering the SVG
        <img
          src={url}
          alt="The Artwork"
          onLoad={handleImageLoad}
          className="hidden"
        />
      )}
      {containerSize && viewBox && imageSize && (
        <>
          <svg
            ref={svgRef}
            width={containerSize.width}
            height={containerSize.height}
            viewBox={`0 0 ${viewBox.width} ${viewBox.height}`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            style={{ borderWidth: 0 }}
          >
            <g
              style={{
                transformOrigin: `${viewBox.width / 2}px ${
                  viewBox.height / 2
                }px`,
              }}
              transform={`translate(${
                (translate.x * viewBox.width) / containerSize.width
              } ${
                (translate.y * viewBox.height) / containerSize.height
              }) scale(${scale})`}
            >
              <g
                transform={`translate(${
                  viewBox.width / 2 - rescaledImageSize.width / 2
                }, ${viewBox.height / 2 - rescaledImageSize.height / 2})`}
              >
                <foreignObject
                  width={rescaledImageSize.width}
                  height={rescaledImageSize.height}
                >
                  <img
                    src={url}
                    alt="The Artwork"
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      borderWidth: 0,
                    }}
                  />
                </foreignObject>
              </g>
              <g
                transform={`translate(${
                  viewBox.width / 2 - rescaledImageSize.width / 2 - frameWidth
                }, ${
                  viewBox.height / 2 - rescaledImageSize.height / 2 - frameWidth
                })`}
              >
                <path
                  d={getFramePath(rescaledImageSize, "left", frameWidth)}
                  fill={`rgb(${color[0]}, ${color[1]}, ${color[2]})`}
                  style={{
                    filter: "drop-shadow(-30px 0px 15px rgba(0, 0, 0, 0.3))",
                  }}
                ></path>
                <path
                  d={getFramePath(rescaledImageSize, "left", frameWidth)}
                  fill={`rgb(${color[0]}, ${color[1]}, ${color[2]})`}
                  style={{
                    filter: "drop-shadow(-14px 0px 7px rgba(0, 0, 0, 0.2))",
                  }}
                ></path>
                <path
                  d={getFramePath(rescaledImageSize, "right", frameWidth)}
                  fill={`rgb(${color[0]}, ${color[1]}, ${color[2]})`}
                  style={{
                    filter: "drop-shadow(-10px 0px 5px rgba(0, 0, 0, 0.3))",
                  }}
                ></path>
                <path
                  d={getFramePath(rescaledImageSize, "bottom", frameWidth)}
                  fill={`rgb(${color[0]}, ${color[1]}, ${color[2]})`}
                ></path>
                <path
                  d={getFramePath(rescaledImageSize, "top", frameWidth)}
                  fill={`rgb(${color[0]}, ${color[1]}, ${color[2]})`}
                ></path>
              </g>
            </g>
          </svg>
          <Button
            size="icon"
            className="absolute bottom-2 right-2 rounded-full"
            onClick={() => downloadPng()}
          >
            <DownloadIcon></DownloadIcon>
          </Button>
        </>
      )}
    </div>
  );
};

function getFramePath(
  rescaledImageSize: { width: number; height: number },
  side: string,
  frameWidth: number
) {
  const d = frameWidth;
  const w = rescaledImageSize.width + 2 * d;
  const h = rescaledImageSize.height + 2 * d;

  switch (side) {
    case "left":
      return `M 0 0 L 0 ${h} L ${d} ${h - d} L ${d} ${d} Z`;
    case "right":
      return `M ${w} 0 L ${w} ${h} L ${w - d} ${h - d} L ${w - d} ${d} Z`;
    case "top":
      return `M 0 0 L ${w} 0 L ${w - d} ${d} L ${d} ${d} Z`;
    case "bottom":
      return `M ${0} ${h} L ${w} ${h} L ${w - d} ${h - d} L ${d} ${h - d} Z`;
    default:
      return "";
  }
}

function getRescaledImageSize(
  { width, height }: { width: number; height: number },
  { width: viewWidth, height: viewHeight }: { width: number; height: number },
  margin: number
): { width: number; height: number } {
  const ratio = width / height;
  const maxWidth = viewWidth - 2 * margin;
  const maxHeight = viewHeight - 2 * margin;

  return ratio >= 1
    ? { width: maxWidth, height: maxWidth / ratio }
    : { width: maxHeight * ratio, height: maxHeight };
}
