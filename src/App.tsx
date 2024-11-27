import MainSection from "./components/MainSection";
import { useState } from "react";
import { MinusIcon, PlusIcon, ResetIcon } from "@radix-ui/react-icons";
import * as Separator from "@radix-ui/react-separator";

function App() {
  const [url, setUrl] = useState<string | null>(null);

  return (
    <>
      <div className="flex items-center justify-center w-full h-full gap-5">
        <section className="w-[750px] h-[750px] chessboard flex items-center justify-center">
          <MainSection url={url} setUrl={setUrl}></MainSection>
        </section>
        <div className="h-[750px] flex flex-col gap-2">
          <button
            className="rounded-full bg-gray-100 p-3"
            onClick={() => setUrl(null)}
          >
            <ResetIcon className="text-gray-800" />
          </button>
          <Separator.Root
            className="SeparatorRoot border border-gray-100"
            style={{ margin: "15px 0" }}
          />
          <button className="rounded-full bg-gray-100 p-3">
            <PlusIcon className="text-gray-800"></PlusIcon>
          </button>
          <button className="rounded-full bg-gray-100 p-3">
            <MinusIcon className="text-gray-800"></MinusIcon>
          </button>
          <Separator.Root
            className="SeparatorRoot border border-gray-100"
            style={{ margin: "15px 0" }}
          />
        </div>
      </div>
    </>
  );
}

export default App;
