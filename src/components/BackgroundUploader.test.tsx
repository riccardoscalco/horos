import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { BackgroundUploader } from "./BackgroundUploader";

describe("BackgroundUploader", () => {
  it("sets the background URL when an image is chosen", async () => {
    const setUrl = vi.fn();
    render(<BackgroundUploader setUrl={setUrl} />);

    await userEvent.upload(
      screen.getByLabelText("Upload background image"),
      new File(["pixels"], "wall.jpg", { type: "image/jpeg" }),
    );

    expect(setUrl).toHaveBeenCalledWith("blob:test-image");
  });

  it("opens the background file picker when Enter is pressed on the upload icon", async () => {
    const { container } = render(<BackgroundUploader setUrl={vi.fn()} />);
    const input = screen.getByLabelText("Upload background image");
    const openPicker = vi.spyOn(input, "click");

    (container.querySelector("label") as HTMLLabelElement).focus();
    await userEvent.keyboard("{Enter}");

    expect(openPicker).toHaveBeenCalledOnce();
  });
});
