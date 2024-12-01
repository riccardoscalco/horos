import { useState, useEffect, forwardRef, useRef } from "react";
import domtoimage from "dom-to-image-more";

export const EyeDropper = forwardRef<SVGSVGElement>((_, svgRef) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [ctx, setCtx] = useState<CanvasRenderingContext2D | null>(null);
  const [rect, setRect] = useState({ top: 0, bottom: 0, left: 0, right: 0 });
  const [pixelData, setPixelData] = useState<Uint8ClampedArray | null>(null);

  const canvasRef = useRef(null);
  const l = 7;

  useEffect(() => {
    if (
      svgRef &&
      svgRef instanceof Object &&
      "current" in svgRef &&
      svgRef.current
    ) {
      const { top, bottom, left, right } =
        svgRef.current.getBoundingClientRect();
      setRect({ top, bottom, left, right });

      const fetchContext = async (
        svgRef: React.ForwardedRef<SVGSVGElement>
      ) => {
        try {
          const context = await getContext(svgRef?.current);
          setCtx(context);
        } catch (error) {
          console.error("Failed to fetch context:", error);
        }
      };

      fetchContext(svgRef);
    }
  }, [svgRef?.current]);

  useEffect(() => {
    if (pixelData && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      const gridSize = l * 2 + 1;
      const pixelSize = Math.floor(canvas.width / gridSize); // Size of each grid cell

      // Disable image smoothing to get a pixelated effect
      ctx.imageSmoothingEnabled = false;
      ctx.webkitImageSmoothingEnabled = false;
      ctx.mozImageSmoothingEnabled = false;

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
    }
  }, [pixelData, l]);

  useEffect(() => {
    const { top, bottom, left, right } = rect;
    setPosition({ x: left + (right - left) / 2, y: top + (bottom - top) / 2 });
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
    node: SVGSVGElement
  ): Promise<CanvasRenderingContext2D | null> {
    const width = node.clientWidth;
    const height = node.clientHeight;

    try {
      const dataUrl = await domtoimage.toPng(node, { width, height });
      console.log(dataUrl);

      // Return a promise that resolves when the image is loaded and drawn
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = dataUrl;

        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d");

          if (ctx) {
            //ctx.imageSmoothingEnabled = false;
            ctx.drawImage(img, 0, 0);
            resolve(ctx); // Resolve with the context
          } else {
            console.error("Failed to get canvas context");
            resolve(null); // Resolve with null if no context is available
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
        top: position.y - 50, // Offset to center the circle
        left: position.x - 50,
        width: "100px",
        height: "100px",
        backgroundColor: "transparent",
        borderRadius: "50%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        //pointerEvents: "none", // Allows interaction with elements underneath the circle
      }}
      onClick={() => console.log("click eye-dropper")}
    >
      <canvas
        ref={canvasRef}
        width={l * 2 + 1}
        height={l * 2 + 1}
        style={{ width: "100%", height: "100%", borderRadius: "50%" }}
      />
    </div>
  );
});
