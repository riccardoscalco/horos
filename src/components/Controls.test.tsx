import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { Controls } from "./Controls";

function renderControls(scale = 1) {
  const props = {
    setUrl: vi.fn(),
    scale,
    setScale: vi.fn(),
    setTranslate: vi.fn(),
    svgRef: createRef<HTMLElement>(),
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

  it("names a button in a tooltip when the pointer rests on it", async () => {
    renderControls();

    await userEvent.hover(screen.getByRole("button", { name: "Center image" }));

    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "Center image",
    );
  });

  it("names a button in a tooltip when it gets keyboard focus", async () => {
    renderControls();

    await userEvent.tab();

    expect(await screen.findByRole("tooltip")).toHaveTextContent("Zoom out");
  });

  it("shows the zoom level as a percentage", () => {
    renderControls(1.3000000000000003);

    expect(screen.getByText("130%")).toBeInTheDocument();
  });

  it("offers to download the framed artwork", () => {
    renderControls();

    expect(
      screen.getByRole("button", { name: "Download PNG" }),
    ).toBeInTheDocument();
  });
});
