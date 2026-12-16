import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { toPng } from "html-to-image";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { DownloadButton } from "./DownloadButton";

vi.mock("html-to-image", () => ({
  toPng: vi.fn(() => Promise.resolve("data:image/png;base64,AAAA")),
}));

describe("DownloadButton", () => {
  it("writes what it does on the button", () => {
    render(<DownloadButton ref={createRef<HTMLElement>()} />);

    expect(screen.getByRole("button")).toHaveTextContent("Download PNG");
  });

  it("downloads the referenced element as out.png when clicked", async () => {
    const element = document.createElement("div");
    const ref = createRef<HTMLElement>();
    ref.current = element;
    const clickedLinks: HTMLAnchorElement[] = [];
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(
      function (this: HTMLAnchorElement) {
        clickedLinks.push(this);
      },
    );
    render(<DownloadButton ref={ref} />);

    await userEvent.click(screen.getByRole("button", { name: "Download PNG" }));

    expect(toPng).toHaveBeenCalledWith(element, expect.any(Object));
    await waitFor(() => expect(clickedLinks).toHaveLength(1));
    expect(clickedLinks[0].download).toBe("out.png");
    expect(clickedLinks[0].href).toBe("data:image/png;base64,AAAA");
  });
});
