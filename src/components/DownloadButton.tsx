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
    <Button
      className="absolute bottom-3 right-3 rounded-full"
      onClick={() => downloadPng()}
    >
      <DownloadIcon></DownloadIcon>
      Download PNG
    </Button>
  );
});
