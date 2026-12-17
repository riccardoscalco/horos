import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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
    isEyeDropperActive: false,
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

  // The drop shadow of a frame piece, as "dx dy stdDeviation", or null.
  const dropOf = (container: HTMLElement, piece: Element) => {
    const id = piece.getAttribute("filter")?.match(/url\(#(.+)\)/)?.[1];
    const drop = id && container.querySelector(`#${id} feDropShadow`);
    return drop
      ? ["dx", "dy", "stdDeviation"]
          .map((name) => drop.getAttribute(name))
          .join(" ")
      : null;
  };

  it.each([
    ["left", "-30 0 15"],
    ["top", "0 -30 15"],
    ["right", "30 0 15"],
    ["bottom", "0 30 15"],
  ] as const)("casts the frame shadow to the %s", (shadow, offset) => {
    const { container } = renderCanvas({ shadow });
    loadArtwork();

    // The long shadow the frame casts on the background.
    const drops = [...container.querySelectorAll("path")].map((piece) =>
      dropOf(container, piece),
    );
    expect(drops).toContain(offset);
  });

  it.each(["left", "top", "right", "bottom"] as const)(
    "clips the inner shadows to the frame but not the shadow cast to the %s",
    (shadow) => {
      const { container } = renderCanvas({ shadow });
      loadArtwork();

      // The frame's outer size: the farthest corner of its pieces.
      const pieces = [...container.querySelectorAll("path")];
      const [w, h] = pieces
        .flatMap((piece) => [
          ...piece.getAttribute("d")!.matchAll(/L ([\d.]+) ([\d.]+)/g),
        ])
        .reduce(
          ([mw, mh], [, x, y]) => [Math.max(mw, +x), Math.max(mh, +y)],
          [0, 0],
        );
      const clip = container.querySelector("clipPath")!;
      expect(clip.querySelector("rect")).toHaveAttribute("width", String(w));
      expect(clip.querySelector("rect")).toHaveAttribute("height", String(h));

      const shadowed = pieces.filter((piece) => dropOf(container, piece));
      const isCast = (piece: Element) =>
        /(^| )-?(30|14) /.test(dropOf(container, piece)!);
      expect(shadowed.filter(isCast)).toHaveLength(2);
      shadowed.forEach((piece) =>
        isCast(piece)
          ? expect(piece).not.toHaveAttribute("clip-path")
          : expect(piece).toHaveAttribute("clip-path", `url(#${clip.id})`),
      );
    },
  );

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

  it("tells keyboard users that the arrow keys move the image", () => {
    renderCanvas();

    expect(
      screen.getByRole("group", {
        name: "Artwork. Use the arrow keys to move it",
      }),
    ).toHaveAttribute("tabindex", "0");
  });

  it("takes keyboard focus when the image is clicked", async () => {
    const { container } = renderCanvas();
    loadArtwork();
    const svg = container.querySelector("svg") as SVGSVGElement;

    await userEvent.click(svg);

    expect(
      screen.getByRole("group", {
        name: "Artwork. Use the arrow keys to move it",
      }),
    ).toHaveFocus();
  });

  it("keeps the browser from dragging the image away", () => {
    const { container } = renderCanvas();
    loadArtwork();
    const svg = container.querySelector("svg") as SVGSVGElement;

    // fireEvent returns false when the event's default was prevented.
    expect(fireEvent.dragStart(svg)).toBe(false);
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

  it("shows an open hand over the image and a closed one while dragging", () => {
    const { container } = renderCanvas();
    loadArtwork();
    const svg = container.querySelector("svg") as SVGSVGElement;

    expect(svg).toHaveClass("cursor-grab");
    fireEvent.mouseDown(svg, { clientX: 100, clientY: 100 });
    expect(svg).toHaveClass("cursor-grabbing");
    fireEvent.mouseUp(svg);
    expect(svg).toHaveClass("cursor-grab");
  });

  it("shows no hand while the eye dropper is active", () => {
    const { container } = renderCanvas({ isEyeDropperActive: true });
    loadArtwork();
    const svg = container.querySelector("svg") as SVGSVGElement;

    expect(svg).not.toHaveClass("cursor-grab");
    expect(svg).not.toHaveClass("cursor-grabbing");
  });
});
