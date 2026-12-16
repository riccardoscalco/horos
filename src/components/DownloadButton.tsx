import { Button } from "./ui/button";
import { DownloadIcon } from "@radix-ui/react-icons";
import { forwardRef } from "react";
import { toPng } from "html-to-image";

export const DownloadButton = forwardRef<HTMLElement>((_, svgRef) => {
  function downloadPng() {
    if (
      svgRef &&
      svgRef instanceof Object &&
      "current" in svgRef &&
      svgRef.current
    ) {
      const width = svgRef.current.clientWidth * window.devicePixelRatio;
      const height = svgRef.current.clientHeight * window.devicePixelRatio;
      toPng(svgRef.current, {
        width,
        height,
      })
        .then(function (dataUrl: string) {
          const link = document.createElement("a");
          link.download = "out.png";
          link.href = dataUrl;
          link.click();
        })
        .catch(function (error: unknown) {
          console.error("oops, something went wrong!", error);
        });
    }
  }

  return (
    // In a portrait screen the tools row is narrow: show the icon alone,
    // keeping the words for screen readers.
    <Button
      className="rounded-full portrait:w-9 portrait:px-0"
      onClick={() => downloadPng()}
    >
      <DownloadIcon></DownloadIcon>
      <span className="portrait:sr-only">Download PNG</span>
    </Button>
  );
});
