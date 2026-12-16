import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SliderDemo } from "./slider";

describe("SliderDemo", () => {
  it("shows the default value", () => {
    render(
      <SliderDemo
        defaultValue={30}
        min={10}
        max={70}
        step={5}
        label="Frame width"
        onValueChange={vi.fn()}
      />,
    );

    expect(screen.getByRole("slider", { name: "Frame width" })).toHaveAttribute("aria-valuenow", "30");
  });

  it("increases the value by one step when ArrowRight is pressed", async () => {
    const onValueChange = vi.fn();
    render(
      <SliderDemo
        defaultValue={30}
        min={10}
        max={70}
        step={5}
        label="Frame width"
        onValueChange={onValueChange}
      />,
    );

    screen.getByRole("slider", { name: "Frame width" }).focus();
    await userEvent.keyboard("{ArrowRight}");

    expect(onValueChange).toHaveBeenCalledWith([35]);
  });
});
