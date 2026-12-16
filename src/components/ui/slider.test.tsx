import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SliderDemo } from "./slider";

function renderSlider(onValueChange = vi.fn()) {
  render(
    <SliderDemo
      value={30}
      min={10}
      max={70}
      step={5}
      label="Frame width"
      onValueChange={onValueChange}
    />,
  );
  return onValueChange;
}

describe("SliderDemo", () => {
  it("shows the given value", () => {
    renderSlider();

    expect(screen.getByRole("slider", { name: "Frame width" })).toHaveAttribute("aria-valuenow", "30");
  });

  it("writes its name and value above the track", () => {
    renderSlider();

    expect(screen.getByText("Frame width").nextSibling).toHaveTextContent("30");
  });

  it("increases the value by one step when ArrowRight is pressed", async () => {
    const onValueChange = renderSlider();

    screen.getByRole("slider", { name: "Frame width" }).focus();
    await userEvent.keyboard("{ArrowRight}");

    expect(onValueChange).toHaveBeenCalledWith([35]);
  });
});
