import { toCanvas } from "html-to-image";
import { forwardRef, useEffect, useRef, useState } from "react";

interface Props {
  setColor: React.Dispatch<React.SetStateAction<[number, number, number]>>;
}

export const EyeDropper = forwardRef<HTMLElement, Props>(
  ({ setColor }, svgRef) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [ctx, setCtx] = useState<CanvasRenderingContext2D | null>(null);
    const [rect, setRect] = useState({ top: 0, bottom: 0, left: 0, right: 0 });
    const [pixelData, setPixelData] = useState<Uint8ClampedArray | null>(null);

    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const l = 7;
    const s = (l * 2 + 1) * 8; // 8 is the size of the squares that represent the pixels in the eye-dropper

    useEffect(() => {
      if (
        svgRef &&
        svgRef instanceof Object &&
        "current" in svgRef &&
        svgRef.current
      ) {
        const element = svgRef.current;

        const { top, bottom, left, right } =
          svgRef.current.getBoundingClientRect();
        setRect({ top, bottom, left, right });

        const fetchContext = async () => {
          try {
            const context = await getContext(element);
            setCtx(context);
          } catch (error) {
            console.error("Failed to fetch context:", error);
          }
        };

        fetchContext();
      }
    }, [svgRef]);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (pixelData && canvas) {
        const ctx = canvas.getContext("2d");
        const gridSize = l * 2 + 1;
        const pixelSize = Math.floor(canvas.width / gridSize); // Size of each grid cell, canvas.width / gridSize should be an integer.

        // Draw
        if (ctx) {
          // Disable image smoothing to get a pixelated effect
          ctx.imageSmoothingEnabled = false;

          // Clear canvas before drawing
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          // Draw pixel grid
          for (let y = 0; y < gridSize; y++) {
            for (let x = 0; x < gridSize; x++) {
              const pixelIndex = (y * gridSize + x) * 4;
              const r = pixelData[pixelIndex];
              const g = pixelData[pixelIndex + 1];
              const b = pixelData[pixelIndex + 2];
              const a = pixelData[pixelIndex + 3] / 255;

              ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a})`;
              ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
            }
          }

          // Draw grid lines
          ctx.strokeStyle = "rgb(156 163 175)";
          ctx.lineWidth = 1 / window.devicePixelRatio;

          for (let i = 0; i <= gridSize; i++) {
            // Horizontal lines
            ctx.beginPath();
            ctx.moveTo(0, i * pixelSize);
            ctx.lineTo(canvas.width, i * pixelSize);
            ctx.stroke();

            // Vertical lines
            ctx.beginPath();
            ctx.moveTo(i * pixelSize, 0);
            ctx.lineTo(i * pixelSize, canvas.height);
            ctx.stroke();
          }

          // Draw white stroke around the center square
          const centerIndex = Math.floor(gridSize / 2);
          const centerX = centerIndex * pixelSize;
          const centerY = centerIndex * pixelSize;

          const dd = 2;
          ctx.strokeStyle = "black";
          ctx.lineWidth = 2;
          ctx.strokeRect(
            centerX - dd,
            centerY - dd,
            pixelSize + 2 * dd,
            pixelSize + 2 * dd,
          );

          ctx.strokeStyle = "white";
          ctx.lineWidth = 2;
          ctx.strokeRect(centerX, centerY, pixelSize, pixelSize);
        }
      }
    }, [pixelData, l]);

    useEffect(() => {
      const { top, bottom, left, right } = rect;
      setPosition({
        x: left + (right - left) / 2,
        y: top + (bottom - top) / 2,
      });
      // Fill the magnifier at the center as soon as the snapshot is ready,
      // so it shows up without waiting for the pointer to move.
      if (ctx) {
        getColor((right - left) / 2, (bottom - top) / 2, ctx);
      }
      const handleMouseMove = (e: MouseEvent) => {
        const x0 = e.clientX;
        const y0 = e.clientY;

        if (
          x0 >= left + s / 2 &&
          x0 <= right - s / 2 &&
          y0 >= top + s / 2 &&
          y0 <= bottom - s / 2
        ) {
          document.documentElement.style.cursor = "none";
        } else {
          document.documentElement.style.cursor = "auto";
        }

        const x = Math.max(left + s / 2, Math.min(x0, right - s / 2));
        const y = Math.max(top + s / 2, Math.min(y0, bottom - s / 2));

        if (ctx) {
          getColor(x - left, y - top, ctx);
        }

        setPosition({
          x,
          y,
        });
      };

      window.addEventListener("mousemove", handleMouseMove);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
      };
    }, [ctx, rect, s]);

    async function getContext(
      node: HTMLElement,
    ): Promise<CanvasRenderingContext2D | null> {
      const pixelRatio = window.devicePixelRatio;
      const width = node.clientWidth / pixelRatio;
      const height = node.clientHeight / pixelRatio;

      const canvas = await toCanvas(node, { width, height });
      const ctx = canvas.getContext("2d", { willReadFrequently: true });

      if (ctx) {
        ctx.scale(1 / pixelRatio, 1 / pixelRatio);
        return ctx;
      }

      return null;
    }

    function getColor(x: number, y: number, ctx: CanvasRenderingContext2D) {
      setPixelData(ctx.getImageData(x - l, y - l, l * 2 + 1, l * 2 + 1).data);
    }

    return (
      <div
        style={{
          position: "fixed",
          top: position.y - s / 2,
          left: position.x - s / 2,
          width: `${s}px`,
          height: `${s}px`,
          backgroundColor: "transparent",
          // Nothing to show until the snapshot of the artwork is ready.
          visibility: pixelData ? "visible" : "hidden",
          borderRadius: "50%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        onClick={() => {
          if (pixelData) {
            const index =
              pixelData?.length / 4 - (pixelData?.length / 4 + 1) / 2;
            const [r, g, b] = pixelData.slice(index * 4, index * 4 + 4);
            setColor([r, g, b]);
          }
        }}
      >
        <canvas
          ref={canvasRef}
          width={`${s * window.devicePixelRatio}px`}
          height={`${s * window.devicePixelRatio}px`}
          style={{
            width: `${s}px`,
            height: `${s}px`,
            borderRadius: "50%",
            imageRendering: "pixelated",
            //cursor: "none",
          }}
          className="border-2 border-muted-foreground"
        />
      </div>
    );
  },
);
