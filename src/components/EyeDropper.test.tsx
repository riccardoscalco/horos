import { act, fireEvent, render } from "@testing-library/react";
import { toCanvas } from "html-to-image";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { EyeDropper } from "./EyeDropper";

vi.mock("html-to-image", () => ({ toCanvas: vi.fn() }));

// A 15x15 pixel sample whose center pixel is rgb(10, 20, 30).
function pixelSample() {
  const size = 15;
  const data = new Uint8ClampedArray(size * size * 4);
  const center = (7 * size + 7) * 4;
  data.set([10, 20, 30, 255], center);
  return data;
}

async function renderEyeDropper() {
  // jsdom has no canvas drawing support: the magnifier draws nothing.
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  const getImageData = vi.fn(() => ({ data: pixelSample() }));
  vi.mocked(toCanvas).mockResolvedValue({
    getContext: () => ({ scale: vi.fn(), getImageData }),
  } as unknown as HTMLCanvasElement);

  const artwork = document.createElement("div");
  artwork.getBoundingClientRect = () =>
    ({ top: 0, left: 0, right: 500, bottom: 500 }) as DOMRect;
  const ref = createRef<HTMLElement>();
  ref.current = artwork;
  const setColor = vi.fn();
  const { container } = render(<EyeDropper ref={ref} setColor={setColor} />);
  await act(async () => {}); // let the snapshot of the artwork resolve

  return {
    magnifier: container.firstChild as HTMLElement,
    getImageData,
    setColor,
  };
}

describe("EyeDropper", () => {
  it("shows the magnifier on the center of the artwork without waiting for the pointer", async () => {
    const { magnifier, getImageData } = await renderEyeDropper();

    expect(getImageData).toHaveBeenCalledWith(243, 243, 15, 15);
    expect(magnifier).toHaveStyle({ visibility: "visible" });
  });

  it("picks the color under the magnifier when clicked", async () => {
    const { magnifier, getImageData, setColor } = await renderEyeDropper();

    fireEvent.mouseMove(window, { clientX: 250, clientY: 250 });
    fireEvent.click(magnifier);

    expect(getImageData).toHaveBeenCalledWith(243, 243, 15, 15);
    expect(setColor).toHaveBeenCalledWith([10, 20, 30]);
  });
});
