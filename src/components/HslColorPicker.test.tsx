import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { HslColorPicker } from "./HslColorPicker";

function renderPicker() {
  const onColorChange = vi.fn();
  render(
    <HslColorPicker
      hue={10}
      saturation={50}
      lightness={50}
      onColorChange={onColorChange}
    />,
  );
  return onColorChange;
}

describe("HslColorPicker", () => {
  it("shows a slider for hue, saturation and lightness with the current values", () => {
    renderPicker();

    expect(screen.getByRole("slider", { name: "Hue" })).toHaveAttribute(
      "aria-valuenow",
      "10",
    );
    expect(screen.getByRole("slider", { name: "Saturation" })).toHaveAttribute(
      "aria-valuenow",
      "50",
    );
    expect(screen.getByRole("slider", { name: "Lightness" })).toHaveAttribute(
      "aria-valuenow",
      "50",
    );
  });

  it("writes each slider's name and value above it", () => {
    render(
      <HslColorPicker
        hue={210}
        saturation={40}
        lightness={60}
        onColorChange={vi.fn()}
      />,
    );

    expect(screen.getByText("Hue").nextSibling).toHaveTextContent("210°");
    expect(screen.getByText("Saturation").nextSibling).toHaveTextContent(
      "40%",
    );
    expect(screen.getByText("Lightness").nextSibling).toHaveTextContent("60%");
  });

  it("reports the new hue when the hue slider moves", async () => {
    const onColorChange = renderPicker();

    screen.getByRole("slider", { name: "Hue" }).focus();
    await userEvent.keyboard("{ArrowRight}");

    expect(onColorChange).toHaveBeenCalledWith([11, 50, 50]);
  });

  it("reports the new saturation when the saturation slider moves", async () => {
    const onColorChange = renderPicker();

    screen.getByRole("slider", { name: "Saturation" }).focus();
    await userEvent.keyboard("{ArrowRight}");

    expect(onColorChange).toHaveBeenCalledWith([10, 51, 50]);
  });

  it("reports the new lightness when the lightness slider moves", async () => {
    const onColorChange = renderPicker();

    screen.getByRole("slider", { name: "Lightness" }).focus();
    await userEvent.keyboard("{ArrowRight}");

    expect(onColorChange).toHaveBeenCalledWith([10, 50, 51]);
  });
});
