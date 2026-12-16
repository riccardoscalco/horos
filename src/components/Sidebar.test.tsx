import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Sidebar } from "./Sidebar";

function renderSidebar(overrides = {}) {
  const props = {
    color: [0, 0, 0] as [number, number, number] | string,
    setColor: vi.fn(),
    backgroundUrl: null as string | null,
    backgroundColor: null as [number, number, number] | null,
    setBackgroundColor: vi.fn(),
    backgroundNoise: false,
    setBackgroundNoise: vi.fn(),
    frameWidth: 30,
    setFrameWidth: vi.fn(),
    activateEyeDropper: vi.fn(),
    isEyeDropperActive: false,
    setBackgroundUrl: vi.fn(),
    shadow: "left" as "left" | "top" | "bottom" | "right",
    setShadow: vi.fn(),
    ...overrides,
  };
  render(<Sidebar {...props} />);
  return props;
}

describe("Sidebar", () => {
  it("labels the frame and background sections with a title", () => {
    renderSidebar();

    expect(screen.getByRole("region", { name: "Frame" })).toBeTruthy();
    expect(screen.getByRole("region", { name: "Background" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Frame" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Background" })).toBeTruthy();
  });

  it("titles the background color swatches", () => {
    renderSidebar();
    const background = screen.getByRole("region", { name: "Background" });

    expect(
      within(background).getByRole("heading", { name: "Color" }),
    ).toBeTruthy();
  });

  it.skip("puts the grain switch after the color swatches and before the image upload", () => {
    renderSidebar();
    const grain = screen.getByRole("switch", { name: "Grain" });

    expect(
      screen.getByLabelText("Custom background color").compareDocumentPosition(grain),
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(
      grain.compareDocumentPosition(screen.getByLabelText("Upload background image")),
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  it("titles the color and texture choices of the frame", () => {
    renderSidebar();
    const frame = screen.getByRole("region", { name: "Frame" });

    expect(within(frame).getByRole("heading", { name: "Color" })).toBeTruthy();
    expect(within(frame).getByRole("heading", { name: "Texture" })).toBeTruthy();
  });

  it("names the eyedropper in a tooltip when the pointer rests on it", async () => {
    renderSidebar();

    await userEvent.hover(
      screen.getByRole("button", { name: "Pick color from image" }),
    );

    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "Pick color from image",
    );
  });

  it("offers to stop picking color while the eyedropper is on", async () => {
    const { activateEyeDropper } = renderSidebar({ isEyeDropperActive: true });

    await userEvent.click(
      screen.getByRole("button", { name: "Stop picking color" }),
    );

    expect(activateEyeDropper).toHaveBeenCalledWith(false);
  });

  it.skip("shows the grain switch as on while the grain is on, and turns it off", async () => {
    const { setBackgroundNoise } = renderSidebar({ backgroundNoise: true });
    const grain = screen.getByRole("switch", { name: "Grain" });

    expect(grain).toHaveAttribute("aria-checked", "true");
    await userEvent.click(grain);

    expect(setBackgroundNoise).toHaveBeenCalledWith(false);
  });

  describe("frame", () => {
    it("widens the frame by one step when the width slider moves right", async () => {
      const { setFrameWidth } = renderSidebar();

      screen.getByRole("slider", { name: "Width" }).focus();
      await userEvent.keyboard("{ArrowRight}");

      expect(setFrameWidth).toHaveBeenCalledWith(35);
    });

    it("sets a black frame when the black swatch is clicked", async () => {
      const { setColor } = renderSidebar();

      await userEvent.click(screen.getByRole("button", { name: "Black frame" }));

      expect(setColor).toHaveBeenCalledWith([0, 0, 0]);
    });

    it("sets a white frame when the white swatch is clicked", async () => {
      const { setColor } = renderSidebar();

      await userEvent.click(screen.getByRole("button", { name: "White frame" }));

      expect(setColor).toHaveBeenCalledWith([255, 255, 255]);
    });

    it("sets a wood texture when a texture swatch is clicked", async () => {
      const { setColor } = renderSidebar();

      await userEvent.click(
        screen.getByRole("button", { name: "Texture wood8" }),
      );

      expect(setColor).toHaveBeenCalledWith("wood8");
    });

    it("marks only the swatch of the current frame color as selected", () => {
      renderSidebar({ color: "wood8" });

      expect(
        screen.getByRole("button", { name: "Texture wood8" }),
      ).toHaveAttribute("aria-pressed", "true");
      expect(
        screen.getByRole("button", { name: "Black frame" }),
      ).toHaveAttribute("aria-pressed", "false");
    });

    it("marks no swatch as selected for a color picked from the image", () => {
      renderSidebar({ color: [12, 34, 56] });

      // Only the shadow side stays selected.
      expect(
        within(screen.getByRole("region", { name: "Frame" }))
          .queryAllByRole("button", { pressed: true })
          .map((button) => button.getAttribute("aria-label")),
      ).toEqual(["Shadow on the left"]);
    });

    it("turns on the eyedropper when the pipette button is clicked", async () => {
      const { activateEyeDropper } = renderSidebar();

      await userEvent.click(
        screen.getByRole("button", { name: "Pick color from image" }),
      );

      expect(activateEyeDropper).toHaveBeenCalledWith(true);
    });
  });

  describe("shadow", () => {
    it("offers the four sides in the frame panel, in the order left, top, bottom, right", () => {
      renderSidebar();
      const frame = screen.getByRole("region", { name: "Frame" });
      const shadow = within(frame).getByRole("group", { name: "Shadow" });

      expect(
        within(shadow)
          .getAllByRole("button")
          .map((button) => button.getAttribute("aria-label")),
      ).toEqual([
        "Shadow on the left",
        "Shadow on top",
        "Shadow at the bottom",
        "Shadow on the right",
      ]);
    });

    it("marks the current side as selected", () => {
      renderSidebar({ shadow: "bottom" });

      expect(
        screen.getByRole("button", { name: "Shadow at the bottom" }),
      ).toHaveAttribute("aria-pressed", "true");
      expect(
        screen.getByRole("button", { name: "Shadow on the left" }),
      ).toHaveAttribute("aria-pressed", "false");
    });

    it("casts the shadow to the side that is clicked", async () => {
      const { setShadow } = renderSidebar();

      await userEvent.click(screen.getByRole("button", { name: "Shadow on top" }));

      expect(setShadow).toHaveBeenCalledWith("top");
    });
  });

  describe("background", () => {
    it("removes background color and image when Transparent background is clicked", async () => {
      const { setBackgroundColor, setBackgroundUrl } = renderSidebar();

      await userEvent.click(
        screen.getByRole("button", { name: "Transparent background" }),
      );

      expect(setBackgroundColor).toHaveBeenCalledWith(null);
      expect(setBackgroundUrl).toHaveBeenCalledWith(null);
    });

    it("sets a light gray background when Light background is clicked", async () => {
      const { setBackgroundColor, setBackgroundUrl } = renderSidebar();

      await userEvent.click(
        screen.getByRole("button", { name: "Light background" }),
      );

      expect(setBackgroundColor).toHaveBeenCalledWith([240, 0, 98]);
      expect(setBackgroundUrl).toHaveBeenCalledWith(null);
    });

    it("sets a dark gray background when Dark background is clicked", async () => {
      const { setBackgroundColor, setBackgroundUrl } = renderSidebar();

      await userEvent.click(
        screen.getByRole("button", { name: "Dark background" }),
      );

      expect(setBackgroundColor).toHaveBeenCalledWith([240, 0, 45]);
      expect(setBackgroundUrl).toHaveBeenCalledWith(null);
    });

    it("marks Transparent background as selected when there is no background", () => {
      renderSidebar();

      expect(
        screen.getByRole("button", { name: "Transparent background" }),
      ).toHaveAttribute("aria-pressed", "true");
    });

    it("marks the dark swatch as selected when the background is dark gray", () => {
      renderSidebar({ backgroundColor: [240, 0, 45] });

      expect(
        screen.getByRole("button", { name: "Dark background" }),
      ).toHaveAttribute("aria-pressed", "true");
      expect(
        screen.getByRole("button", { name: "Transparent background" }),
      ).toHaveAttribute("aria-pressed", "false");
    });

    it("sets the picked color as background when the custom color changes", () => {
      const { setBackgroundColor, setBackgroundUrl } = renderSidebar();

      fireEvent.input(screen.getByLabelText("Custom background color"), {
        target: { value: "#ff0000" },
      });

      expect(setBackgroundColor).toHaveBeenCalledWith([0, 100, 50]);
      expect(setBackgroundUrl).toHaveBeenCalledWith(null);
    });

    it("shows a custom background color in its swatch", () => {
      renderSidebar({ backgroundColor: [0, 100, 50] });
      const input = screen.getByLabelText("Custom background color");

      expect(input).toHaveValue("#ff0000");
      expect(input.parentElement).toHaveStyle({ backgroundColor: "#ff0000" });
      expect(
        screen.getByRole("button", { name: "Dark background" }),
      ).toHaveAttribute("aria-pressed", "false");
    });

    it("leaves the custom swatch empty when a preset is chosen", () => {
      renderSidebar({ backgroundColor: [240, 0, 45] });

      expect(
        screen.getByLabelText("Custom background color").parentElement,
      ).not.toHaveStyle({ backgroundColor: "#737373" });
    });

    it("marks no background swatch as selected when a background image is set", () => {
      renderSidebar({
        backgroundColor: [240, 0, 45],
        backgroundUrl: "blob:wall",
      });

      expect(
        screen.getByRole("button", { name: "Dark background" }),
      ).toHaveAttribute("aria-pressed", "false");
    });

    it.skip("turns on background grain when the grain switch is clicked", async () => {
      const { setBackgroundNoise } = renderSidebar();
      const grain = screen.getByRole("switch", { name: "Grain" });

      expect(grain).toHaveAttribute("aria-checked", "false");
      await userEvent.click(grain);

      expect(setBackgroundNoise).toHaveBeenCalledWith(true);
    });

    it("sets a background image when one is uploaded", async () => {
      const { setBackgroundUrl } = renderSidebar();

      await userEvent.upload(
        screen.getByLabelText("Upload background image"),
        new File(["pixels"], "wall.jpg", { type: "image/jpeg" }),
      );

      expect(setBackgroundUrl).toHaveBeenCalledWith("blob:test-image");
    });
  });
});
