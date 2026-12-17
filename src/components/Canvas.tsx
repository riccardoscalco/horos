import {
  useState,
  useEffect,
  useRef,
  useMemo,
  forwardRef,
  Fragment,
} from "react";
import { cn } from "@/lib/utils";

interface Props {
  url: string;
  backgroundUrl: string | null;
  scale: number;
  translate: { x: number; y: number };
  setTranslate: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;
  color: [number, number, number] | string;
  backgroundColor: [number, number, number] | null;
  backgroundNoise: boolean;
  frameWidth: number;
  shadow: ShadowSide;
  isEyeDropperActive: boolean;
}

export type ShadowSide = "left" | "top" | "bottom" | "right";

// The pieces of a frame lit from the right, so that it casts its shadow to
// the left, in painting order: the side of the frame each piece fills, and
// its drop shadow as [x, y, blur, opacity].
const LEFT_SHADOW_PIECES: [ShadowSide, number[] | null][] = [
  ["top", [0, 2, 4, 0.2]],
  ["bottom", [0, -2, 4, 0.1]],
  ["left", [2, 0, 4, 0.1]],
  ["left", [-26, 0, 15, 0.3]],
  ["left", [-10, 0, 7, 0.2]],
  ["right", [-5, 0, 5, 0.3]],
  ["bottom", null],
  ["top", null],
];

const CLOCKWISE: ShadowSide[] = ["left", "top", "right", "bottom"];

// Turn the light around the frame, a quarter at a time, until the shadow
// falls on the chosen side.
// Each piece also says whether its drop shadow is cast on the background,
// that is, from the left piece out to the left.
function framePieces(
  shadow: ShadowSide,
): [ShadowSide, number[] | null, boolean][] {
  const turns = CLOCKWISE.indexOf(shadow);
  return LEFT_SHADOW_PIECES.map(([side, drop]) => {
    const cast = side === "left" && drop !== null && drop[0] < 0;
    let rotated = drop;
    for (let i = 0; i < turns && rotated; i++) {
      const [x, y, blur, opacity] = rotated;
      rotated = [-y, x, blur, opacity];
    }
    return [CLOCKWISE[(CLOCKWISE.indexOf(side) + turns) % 4], rotated, cast];
  });
}

const WIDTH = 1200;
const HEIGHT = 1200;
const MARGIN = 150;

const viewBox = {
  width: WIDTH,
  height: HEIGHT,
};

export const Canvas = forwardRef<HTMLElement, Props>(
  (
    {
      url,
      backgroundUrl,
      scale,
      translate,
      setTranslate,
      color,
      frameWidth,
      backgroundColor,
      backgroundNoise,
      shadow,
      isEyeDropperActive,
    },
    svgRef,
  ) => {
    const containerRef = useRef<HTMLDivElement>(null);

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
      // No preventDefault: the click must focus the canvas, so that the arrow
      // keys move the image too. select-none keeps the drag from selecting,
      // and onDragStart keeps the browser from dragging the image itself.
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

    const handleTouchEnd = () => {
      handleMouseUp();
    };

    interface KeyDownEvent extends KeyboardEvent {
      key: string;
    }

    const handleKeyDown = (event: KeyDownEvent) => {
      switch (event.key) {
        case "ArrowUp":
          setTranslate((prev) => ({ x: prev.x, y: prev.y - 10 }));
          break;
        case "ArrowDown":
          setTranslate((prev) => ({ x: prev.x, y: prev.y + 10 }));
          break;
        case "ArrowLeft":
          setTranslate((prev) => ({ x: prev.x - 10, y: prev.y }));
          break;
        case "ArrowRight":
          setTranslate((prev) => ({ x: prev.x + 10, y: prev.y }));
          break;
        default:
          break;
      }
    };

    const rescaledImageSize = useMemo(
      () =>
        imageSize
          ? getRescaledImageSize(imageSize, viewBox, MARGIN)
          : { width: 0, height: 0 },
      [imageSize],
    );

    const handleImageLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
      const img = event.currentTarget;
      setImageSize({ width: img.naturalWidth, height: img.naturalHeight });
    };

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

    useEffect(() => {
      const node = containerRef.current;
      if (node) {
        node.addEventListener("keydown", handleKeyDown);
      }
      return () => {
        if (node) {
          node.removeEventListener("keydown", handleKeyDown);
        }
      };
    }, [handleKeyDown]);

    return (
      <div
        tabIndex={0}
        ref={containerRef}
        role="group"
        aria-label="Artwork. Use the arrow keys to move it"
        // The focus ring is drawn around the canvas, by the section holding it.
        className="w-full h-full flex items-center justify-center relative focus-visible:outline-hidden"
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
              ref={svgRef as React.Ref<SVGSVGElement>}
              width={containerSize.width}
              height={containerSize.height}
              viewBox={`0 0 ${viewBox.width} ${viewBox.height}`}
              onMouseDown={handleMouseDown}
              onDragStart={(e) => e.preventDefault()}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchEnd}
              // A hand says the image can be dragged, except while the eye
              // dropper hides the pointer to show its magnifier.
              className={cn(
                "select-none",
                !isEyeDropperActive &&
                  (isPanning ? "cursor-grabbing" : "cursor-grab"),
              )}
              style={{ borderWidth: 0 }}
            >
              <defs>
                <filter
                  id="noise"
                  x="0%"
                  y="0%"
                  width="100%"
                  height="100%"
                  filterUnits="objectBoundingBox"
                  primitiveUnits="userSpaceOnUse"
                  colorInterpolationFilters="linearRGB"
                >
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="1"
                    numOctaves="4"
                    seed="15"
                    stitchTiles="stitch"
                    x="0%"
                    y="0%"
                    width="100%"
                    height="100%"
                    result="turbulence"
                  ></feTurbulence>
                  <feSpecularLighting
                    surfaceScale="10"
                    specularConstant="1"
                    specularExponent="5"
                    lightingColor="hsl(0, 100%, 95%)"
                    x="0%"
                    y="0%"
                    width="100%"
                    height="100%"
                    in="turbulence"
                    result="specularLighting"
                  >
                    <feDistantLight
                      azimuth="3"
                      elevation="100"
                    ></feDistantLight>
                  </feSpecularLighting>
                  <feColorMatrix
                    type="saturate"
                    values="0"
                    x="0%"
                    y="0%"
                    width="100%"
                    height="100%"
                    in="specularLighting"
                    result="colormatrix"
                  ></feColorMatrix>
                </filter>
                {typeof color === "string" && (
                  <>
                    <pattern
                      id="woodTextureLeft"
                      patternUnits="userSpaceOnUse"
                      width={WIDTH}
                      height={HEIGHT}
                    >
                      <image
                        href={`/assets/textures/${color}.jpg`}
                        x="0"
                        y="0"
                        width={WIDTH}
                        height={HEIGHT}
                      />
                    </pattern>
                    <pattern
                      id="woodTextureRight"
                      patternUnits="userSpaceOnUse"
                      width={WIDTH}
                      height={HEIGHT}
                      patternTransform="rotate(180)"
                    >
                      <image
                        href={`/assets/textures/${color}.jpg`}
                        x="0"
                        y="0"
                        width={WIDTH}
                        height={HEIGHT}
                      />
                    </pattern>
                    <pattern
                      id="woodTextureTop"
                      patternUnits="userSpaceOnUse"
                      width={WIDTH}
                      height={HEIGHT}
                      patternTransform="rotate(270)"
                    >
                      <image
                        href={`/assets/textures/${color}.jpg`}
                        x="0"
                        y="0"
                        width={WIDTH}
                        height={HEIGHT}
                      />
                    </pattern>
                    <pattern
                      id="woodTextureBottom"
                      patternUnits="userSpaceOnUse"
                      width={WIDTH}
                      height={HEIGHT}
                      patternTransform="rotate(90)"
                    >
                      <image
                        href={`/assets/textures/${color}.jpg`}
                        //x="0"
                        x={rescaledImageSize.height + frameWidth}
                        y="0"
                        width={WIDTH}
                        height={HEIGHT}
                      />
                    </pattern>
                  </>
                )}
              </defs>
              {backgroundColor && (
                <rect
                  width={viewBox.width}
                  height={viewBox.height}
                  fill={`hsl(${backgroundColor[0]}, ${backgroundColor[1]}%,${backgroundColor[2]}%)`}
                ></rect>
              )}
              {backgroundNoise && (
                <rect
                  width={viewBox.width}
                  height={viewBox.height}
                  filter="url(#noise)"
                  className="mix-blend-multiply"
                ></rect>
              )}
              {backgroundUrl && (
                <image
                  href={backgroundUrl}
                  x="0"
                  y="0"
                  width={viewBox.width}
                  height={viewBox.height}
                  preserveAspectRatio="xMidYMid slice"
                />
              )}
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
                    viewBox.height / 2 -
                    rescaledImageSize.height / 2 -
                    frameWidth
                  })`}
                >
                  {/* The frame's inner shadows are clipped to its outer edge,
                      or their blur would show around it on every side. */}
                  <clipPath id="frameClip">
                    <rect
                      width={rescaledImageSize.width + 2 * frameWidth}
                      height={rescaledImageSize.height + 2 * frameWidth}
                    />
                  </clipPath>
                  {/* SVG filters rather than CSS drop-shadow(), which WebKit,
                      and so every browser on iOS, ignores on SVG elements. */}
                  {framePieces(shadow).map(([side, drop, cast], i) => (
                    <Fragment key={i}>
                      {drop && (
                        <filter
                          id={`frameShadow${i}`}
                          // sRGB as CSS drop-shadow() does: SVG filters blur
                          // in linearRGB by default, which hardens the
                          // shadow's edge.
                          colorInterpolationFilters="sRGB"
                          filterUnits="userSpaceOnUse"
                          x={-100}
                          y={-100}
                          width={rescaledImageSize.width + 2 * frameWidth + 200}
                          height={
                            rescaledImageSize.height + 2 * frameWidth + 200
                          }
                        >
                          <feDropShadow
                            dx={drop[0]}
                            dy={drop[1]}
                            stdDeviation={drop[2]}
                            floodColor="black"
                            floodOpacity={drop[3]}
                          />
                        </filter>
                      )}
                      <path
                        clipPath={
                          drop && !cast ? "url(#frameClip)" : undefined
                        }
                        d={getFramePath(rescaledImageSize, side, frameWidth)}
                        fill={
                          typeof color === "string"
                            ? `url(#woodTexture${side[0].toUpperCase()}${side.slice(1)})`
                            : `rgb(${color[0]}, ${color[1]}, ${color[2]})`
                        }
                        filter={drop ? `url(#frameShadow${i})` : undefined}
                      ></path>
                    </Fragment>
                  ))}
                </g>
              </g>
            </svg>
          </>
        )}
      </div>
    );
  },
);

function getFramePath(
  rescaledImageSize: { width: number; height: number },
  side: string,
  frameWidth: number,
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
  margin: number,
): { width: number; height: number } {
  const ratio = width / height;
  const maxWidth = viewWidth - 2 * margin;
  const maxHeight = viewHeight - 2 * margin;

  return ratio >= 1
    ? { width: maxWidth, height: maxWidth / ratio }
    : { width: maxHeight * ratio, height: maxHeight };
}
