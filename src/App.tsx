import FileUploader from "./components/FileUploader";

function App() {
  return (
    <>
      <div className="flex items-center justify-center w-full h-full">
        <section className="w-[750px] h-[750px] chessboard flex items-center justify-center">
          <FileUploader></FileUploader>
        </section>
      </div>
    </>
  );
}

export default App;
