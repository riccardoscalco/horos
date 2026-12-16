import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Canvas } from "./Canvas";

type CanvasProps = Parameters<typeof Canvas>[0];

function renderCanvas(overrides: Partial<CanvasProps> = {}) {
  const setTranslate = vi.fn();
  const props = {
    url: "blob:artwork",
    backgroundUrl: null,
    scale: 1,
    translate: { x: 0, y: 0 },
    setTranslate,
    color: [0, 0, 0] as [number, number, number],
    backgroundColor: null,
    backgroundNoise: false,
    frameWidth: 30,
    shadow: "left" as const,
    ...overrides,
  };
  const { container } = render(<Canvas {...props} />);
  return { setTranslate, container };
}

// jsdom never loads images, so simulate the hidden image finishing loading.
function loadArtwork(width = 800, height = 600) {
  const img = screen.getByAltText("The Artwork");
  Object.defineProperty(img, "naturalWidth", { value: width });
  Object.defineProperty(img, "naturalHeight", { value: height });
  fireEvent.load(img);
}

describe("Canvas", () => {
  it("shows the framed artwork once the image has loaded", () => {
    const { container } = renderCanvas();

    expect(container.querySelector("svg")).not.toBeInTheDocument();
    loadArtwork();

    expect(container.querySelector("svg")).toBeInTheDocument();
    expect(screen.getByAltText("The Artwork")).toHaveAttribute(
      "src",
      "blob:artwork",
    );
  });

  it("paints the frame with the chosen RGB color", () => {
    const { container } = renderCanvas({ color: [10, 20, 30] });
    loadArtwork();

    const framePieces = container.querySelectorAll("path");
    expect(framePieces.length).toBeGreaterThan(0);
    framePieces.forEach((piece) =>
      expect(piece).toHaveAttribute("fill", "rgb(10, 20, 30)"),
    );
  });

  it.each([
    ["left", "-30px 0px 15px"],
    ["top", "0px -30px 15px"],
    ["right", "30px 0px 15px"],
    ["bottom", "0px 30px 15px"],
  ] as const)("casts the frame shadow to the %s", (shadow, offset) => {
    const { container } = renderCanvas({ shadow });
    loadArtwork();

    // The long shadow the frame casts on the background.
    const styles = [...container.querySelectorAll("path")].map(
      (piece) => piece.getAttribute("style") ?? "",
    );
    expect(styles.some((style) => style.includes(offset))).toBe(true);
  });

  it("paints the frame with a wood texture when a texture name is chosen", () => {
    const { container } = renderCanvas({ color: "wood8" });
    loadArtwork();

    expect(
      container.querySelector("#woodTextureTop image"),
    ).toHaveAttribute("href", "/assets/textures/wood8.jpg");
    expect(container.querySelector("path")).toHaveAttribute(
      "fill",
      "url(#woodTextureTop)",
    );
  });

  it("draws the background color, noise and image when they are set", () => {
    const { container } = renderCanvas({
      backgroundColor: [200, 50, 40],
      backgroundNoise: true,
      backgroundUrl: "blob:background",
    });
    loadArtwork();

    expect(
      container.querySelector('rect[fill="hsl(200, 50%,40%)"]'),
    ).toBeInTheDocument();
    expect(
      container.querySelector('rect[filter="url(#noise)"]'),
    ).toBeInTheDocument();
    expect(
      container.querySelector('image[href="blob:background"]'),
    ).toBeInTheDocument();
  });

  it("moves the image by 10 pixels when an arrow key is pressed", () => {
    const { setTranslate, container } = renderCanvas();
    loadArtwork();

    fireEvent.keyDown(container.firstChild as HTMLElement, {
      key: "ArrowRight",
    });

    const update = setTranslate.mock.calls[0][0];
    expect(update({ x: 0, y: 0 })).toEqual({ x: 10, y: 0 });
  });

  it("pans the image when it is dragged with the mouse", () => {
    const { setTranslate, container } = renderCanvas();
    loadArtwork();
    const svg = container.querySelector("svg") as SVGSVGElement;

    fireEvent.mouseDown(svg, { clientX: 100, clientY: 100 });
    fireEvent.mouseMove(svg, { clientX: 130, clientY: 80 });

    expect(setTranslate).toHaveBeenCalledWith({ x: 30, y: -20 });
  });
});
