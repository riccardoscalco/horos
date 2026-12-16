import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import App from "./App";

vi.mock("html-to-image", () => ({
  toPng: vi.fn(),
  toCanvas: vi.fn(() => new Promise(() => {})),
}));

const image = new File(["pixels"], "artwork.png", { type: "image/png" });

describe("App", () => {
  it("asks for an image when none has been uploaded", () => {
    render(<App />);

    expect(
      screen.getByText("Drop your artwork here"),
    ).toBeInTheDocument();
  });

  it("shows the image tools only once there is an image", async () => {
    render(<App />);

    expect(screen.queryByRole("button", { name: "Zoom in" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Download PNG" })).toBeNull();

    await userEvent.upload(screen.getByLabelText("Choose a file"), image);

    expect(screen.getByRole("button", { name: "Zoom in" })).toBeInTheDocument();
  });

  it("shows the app name and links to the source code", () => {
    render(<App />);

    expect(screen.getByText("AddaFrame")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Source code on GitHub" }),
    ).toHaveAttribute("href", "https://github.com/riccardoscalco/horos");
  });

  it("shows the app version", () => {
    render(<App />);

    expect(screen.getByText("v1.0.0")).toBeInTheDocument();
  });

  it("explains that images stay private when the note is focused", async () => {
    render(<App />);

    await userEvent.tab();

    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "never uploaded",
    );
  });

  it("shows the artwork and the download button after an image is uploaded", async () => {
    render(<App />);

    await userEvent.upload(screen.getByLabelText("Choose a file"), image);

    expect(screen.getByAltText("The Artwork")).toHaveAttribute(
      "src",
      "blob:test-image",
    );
    expect(
      screen.getByRole("button", { name: "Download PNG" }),
    ).toBeInTheDocument();
  });

  it("goes back to the upload area when the image is removed", async () => {
    render(<App />);
    await userEvent.upload(screen.getByLabelText("Choose a file"), image);

    await userEvent.click(screen.getByRole("button", { name: "Remove image" }));

    expect(
      screen.getByText("Drop your artwork here"),
    ).toBeInTheDocument();
  });

  it("applies the chosen frame color to the framed artwork", async () => {
    render(<App />);
    await userEvent.upload(screen.getByLabelText("Choose a file"), image);
    const hiddenImage = screen.getByAltText("The Artwork");
    Object.defineProperty(hiddenImage, "naturalWidth", { value: 800 });
    Object.defineProperty(hiddenImage, "naturalHeight", { value: 600 });
    fireEvent.load(hiddenImage);

    await userEvent.click(screen.getByRole("button", { name: "White frame" }));

    const framedArtwork = screen.getByAltText("The Artwork").closest("svg");
    expect(framedArtwork?.querySelector("path")).toHaveAttribute(
      "fill",
      "rgb(255, 255, 255)",
    );
  });

  it("shows the eyedropper magnifier when the eyedropper is turned on", async () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    const { container } = render(<App />);
    expect(container.querySelector("canvas")).not.toBeInTheDocument();

    await userEvent.click(
      screen.getByRole("button", { name: "Pick color from image" }),
    );

    expect(container.querySelector("canvas")).toBeInTheDocument();
  });
});
