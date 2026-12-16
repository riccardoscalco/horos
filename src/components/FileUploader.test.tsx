import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FileUploader } from "./FileUploader";

const image = new File(["pixels"], "artwork.png", { type: "image/png" });

describe("FileUploader", () => {
  it("shows the upload instructions", () => {
    render(<FileUploader setUrl={vi.fn()} />);

    expect(
      screen.getByText("Drop your artwork here"),
    ).toBeInTheDocument();
  });

  it("says that images never leave the device", () => {
    render(<FileUploader setUrl={vi.fn()} />);

    expect(
      screen.getByText("Your images never leave your device"),
    ).toBeInTheDocument();
  });

  it("sets the image URL when a file is chosen", async () => {
    const setUrl = vi.fn();
    render(<FileUploader setUrl={setUrl} />);

    await userEvent.upload(screen.getByLabelText("Choose a file"), image);

    expect(setUrl).toHaveBeenCalledWith("blob:test-image");
  });

  it("sets the image URL when a file is dropped", () => {
    const setUrl = vi.fn();
    render(<FileUploader setUrl={setUrl} />);

    fireEvent.drop(screen.getByText("Drop your artwork here"), {
      dataTransfer: { files: [image] },
    });

    expect(setUrl).toHaveBeenCalledWith("blob:test-image");
  });
});
