import React from "react";
import ColorPreview from "./components/ColorPreview";

const App = () => {
  return (
    <>
      <div className="main-container h-svh w-full flex justify-center items-center bg-[#fdfffc]">
        <ColorPreview />
      </div>
    </>
  );
};

export default App;
