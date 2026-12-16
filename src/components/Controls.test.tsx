import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Controls } from "./Controls";

function renderControls(scale = 1) {
  const props = {
    setUrl: vi.fn(),
    scale,
    setScale: vi.fn(),
    setTranslate: vi.fn(),
  };
  render(<Controls {...props} />);
  return props;
}

describe("Controls", () => {
  it("increases the scale by 0.1 when Zoom in is clicked", async () => {
    const { setScale } = renderControls(1);

    await userEvent.click(screen.getByRole("button", { name: "Zoom in" }));

    expect(setScale).toHaveBeenCalledWith(1.1);
  });

  it("decreases the scale by 0.1 when Zoom out is clicked", async () => {
    const { setScale } = renderControls(1);

    await userEvent.click(screen.getByRole("button", { name: "Zoom out" }));

    expect(setScale).toHaveBeenCalledWith(0.9);
  });

  it("moves the image back to the center when Center image is clicked", async () => {
    const { setTranslate } = renderControls();

    await userEvent.click(screen.getByRole("button", { name: "Center image" }));

    expect(setTranslate).toHaveBeenCalledWith({ x: 0, y: 0 });
  });

  it("clears the image when Remove image is clicked", async () => {
    const { setUrl } = renderControls();

    await userEvent.click(screen.getByRole("button", { name: "Remove image" }));

    expect(setUrl).toHaveBeenCalledWith(null);
  });
});
