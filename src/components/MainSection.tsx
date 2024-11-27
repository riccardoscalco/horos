import { Canvas } from "./Canvas";
import { FileUploader } from "./FileUploader";

interface Props {
  url: string | null;
  setUrl: React.Dispatch<React.SetStateAction<string | null>>;
}

const MainSection = ({ url, setUrl }: Props) => {
  return (
    <div className="w-full h-full border-dashed border border-slate-900">
      {url ? (
        <Canvas url={url}></Canvas>
      ) : (
        <FileUploader setUrl={setUrl}></FileUploader>
      )}
    </div>
  );
};

export default MainSection;
