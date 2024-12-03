import { useState, useEffect, forwardRef, useRef } from "react";
import { toPng, toCanvas } from "html-to-image";

interface Props {
  setColor: React.Dispatch<React.SetStateAction<[number, number, number]>>;
}

export const EyeDropper = forwardRef<HTMLElement, Props>(
  ({ setColor }, svgRef) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [ctx, setCtx] = useState<CanvasRenderingContext2D | null>(null);
    //const [ctxData, setCtxData] = useState<Uint8ClampedArray | null>(null);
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
      const current = canvasRef.current;
      if (pixelData && current) {
        const canvas = current;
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
            pixelSize + 2 * dd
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
      const handleMouseMove = (e: MouseEvent) => {
        const x = e.clientX;
        const y = e.clientY;

        if (x >= left && x <= right && y >= top && y <= bottom) {
          if (ctx) {
            getColor(x - left, y - top, ctx);
          }
          setPosition({ x, y });
        }
      };

      window.addEventListener("mousemove", handleMouseMove);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
      };
    }, [ctx, rect]);

    async function getContext(
      node: HTMLElement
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

    async function getContextOld(
      node: HTMLElement
    ): Promise<CanvasRenderingContext2D | null> {
      const width = node.clientWidth;
      const height = node.clientHeight;

      try {
        const dataUrl = await toPng(node, { width, height });

        // Return a promise that resolves when the image is loaded and drawn
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.src = dataUrl;

          img.onload = () => {
            const pixelRatio = window.devicePixelRatio;
            const canvas = document.createElement("canvas");
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext("2d", { willReadFrequently: true });

            if (ctx) {
              ctx.scale(1 / pixelRatio, 1 / pixelRatio);
              ctx.drawImage(img, 0, 0);
              resolve(ctx);
            } else {
              console.error("Failed to get canvas context");
              resolve(null);
            }
          };

          img.onerror = (error) => {
            console.error("Image loading failed!", error);
            reject(error); // Reject if image loading fails
          };
        });
      } catch (error) {
        console.error("Oops, something went wrong!", error);
        return null;
      }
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
          borderRadius: "50%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        onClick={() => {
          if (pixelData) {
            const index =
              pixelData?.length / 4 - (pixelData?.length / 4 + 1) / 2;
            const [r, g, b, a] = pixelData.slice(index * 4, index * 4 + 4);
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
            cursor: "none",
          }}
          className="border-2 border-gray-400"
        />
      </div>
    );
  }
);
