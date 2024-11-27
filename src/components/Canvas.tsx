import { useState, useEffect, useRef } from "react";
import domtoimage from "dom-to-image-more";
import { DownloadIcon } from "@radix-ui/react-icons";

interface Props {
  url: string;
}

const WIDTH = 1200;
const HEIGHT = 1200;
const MARGIN = 150;
const FRAME_WIDTH = 30;

export const Canvas = ({ url }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const [imageSize, setImageSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [rescaledImageSize, setRescaledImageSize] = useState<{
    width: number;
    height: number;
  }>({ width: WIDTH, height: HEIGHT });
  const [containerSize, setContainerSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [viewBoxSize, setViewBoxSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [translate, setTranslate] = useState<{
    dx: number;
    dy: number;
  }>({ dx: 0, dy: 0 });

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
      if (containerRef.current && imageSize) {
        const { offsetWidth, offsetHeight } = containerRef.current;
        const viewBox = {
          width: WIDTH,
          height: HEIGHT,
        };
        const rescaledSize = getRescaledImageSize(imageSize, viewBox, MARGIN);
        setContainerSize({ width: offsetWidth, height: offsetHeight });
        setViewBoxSize(viewBox);
        setRescaledImageSize(rescaledSize);
        setTranslate(getTranslate(imageSize, viewBox, MARGIN));
      }
    };

    updateContainerSize();

    // Update size on window resize
    window.addEventListener("resize", updateContainerSize);
    return () => window.removeEventListener("resize", updateContainerSize);
  }, [imageSize, containerRef]);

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
      {containerSize && viewBoxSize && imageSize && (
        <>
          <svg
            ref={svgRef}
            width={containerSize.width}
            height={containerSize.height}
            viewBox={`0 0 ${viewBoxSize.width} ${viewBoxSize.height}`}
            style={{ borderWidth: 0 }}
          >
            <g transform={`translate(${translate.dx}, ${translate.dy})`}>
              <foreignObject
                width={rescaledImageSize.width}
                height={rescaledImageSize.height}
              >
                <img
                  src={url}
                  alt="The Artwork"
                  style={{
                    display: "block",
                    maxWidth: "100%",
                    maxHeight: "100%",
                    objectFit: "contain",
                    borderWidth: 0,
                  }}
                />
              </foreignObject>
            </g>
            <g
              transform={`translate(${translate.dx - FRAME_WIDTH}, ${
                translate.dy - FRAME_WIDTH
              })`}
            >
              <path
                d={getFramePath(rescaledImageSize, "left")}
                fill={"black"}
                style={{
                  filter: "drop-shadow(-30px 0px 15px rgba(0, 0, 0, 0.3))",
                }}
              ></path>
              <path
                d={getFramePath(rescaledImageSize, "left")}
                fill={"black"}
                style={{
                  filter: "drop-shadow(-14px 0px 7px rgba(0, 0, 0, 0.2))",
                }}
              ></path>
              <path
                d={getFramePath(rescaledImageSize, "right")}
                fill={"black"}
                style={{
                  filter: "drop-shadow(-10px 0px 5px rgba(0, 0, 0, 0.3))",
                }}
              ></path>
              <path
                d={getFramePath(rescaledImageSize, "bottom")}
                fill={"black"}
              ></path>
              <path
                d={getFramePath(rescaledImageSize, "top")}
                fill={"black"}
              ></path>
            </g>
          </svg>
          <button
            className="absolute bottom-2 right-2 bg-gray-900 rounded-full p-3"
            onClick={() => downloadPng()}
          >
            <DownloadIcon className="text-gray-50"></DownloadIcon>
          </button>
        </>
      )}
    </div>
  );
};

function getFramePath(
  rescaledImageSize: { width: number; height: number },
  side: string
) {
  const d = FRAME_WIDTH;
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

function getTranslate(
  imageSize: { width: number; height: number },
  viewBoxSize: { width: number; height: number },
  margin: number
): { dx: number; dy: number } {
  const rescaledSize = getRescaledImageSize(imageSize, viewBoxSize, margin);
  const dx = (viewBoxSize.width - rescaledSize.width) / 2;
  const dy = (viewBoxSize.height - rescaledSize.height) / 2;

  return { dx, dy };
}

function getRescaledImageSize(
  imageSize: { width: number; height: number },
  viewBoxSize: { width: number; height: number },
  margin: number
): { width: number; height: number } {
  const ratio = imageSize.width / imageSize.height;
  let w;
  let h;
  if (ratio >= 1) {
    w = viewBoxSize.width - 2 * margin;
    h = (imageSize.height / imageSize.width) * w;
  } else {
    h = viewBoxSize.height - 2 * margin;
    w = (imageSize.width / imageSize.height) * h;
  }
  return { width: w, height: h };
}
