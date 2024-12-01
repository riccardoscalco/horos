import { Button } from "./ui/button";
import { DownloadIcon } from "@radix-ui/react-icons";
import { forwardRef } from "react";
import domtoimage from "dom-to-image-more";

export const DownloadButton = forwardRef<SVGSVGElement>((_, svgRef) => {
  function downloadPng() {
    if (
      svgRef &&
      svgRef instanceof Object &&
      "current" in svgRef &&
      svgRef.current
    ) {
      const width = svgRef.current.clientWidth * 2;
      const height = svgRef.current.clientHeight * 2;
      console.log(width, height);
      domtoimage
        .toPng(svgRef.current, {
          width,
          height,
        })
        .then(function (dataUrl: string) {
          var link = document.createElement("a");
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
      size="icon"
      className="absolute bottom-2 right-2 rounded-full"
      onClick={() => downloadPng()}
    >
      <DownloadIcon></DownloadIcon>
    </Button>
  );
});
