import { useState } from "react";

const ColorPreview = () => {
  const [color, setColor] = useState("");
  const [value, setValue] = useState("");

  const handleInput = (e) => {
    setValue(e);
  };

  const handlePreview = () => {
    setColor(value);
  };

  return (
    <>
      <div className="container w-fit bg-[#011627] p-6 rounded-lg flex flex-col gap-4 sm:gap-6 shadow-xl transform transition-all duration-150">
        <div className="px-4 py-2">
          <h1 className="text-3xl sm:text-5xl font-bold text-[#f5f7fa] uppercase transform transition-all duration-150">
            color previewer
          </h1>
        </div>

        <div className="inp-container flex items-center gap-2">
          <input
            type="text"
            value={value}
            onChange={(e) => {
              handleInput(e.target.value);
            }}
            placeholder="# Enter hex code"
            className="bg-[#fdfffc] text-[#011627] w-full p-2 rounded text-sm placeholder:text-sm sm:text-xl sm:placeholder:text-xl outline-none transform transition-all duration-150"
          />
          <button
            onClick={handlePreview}
            className="bg-[#ff6f59] px-4 py-2 rounded text-sm sm:text-xl transform transition-all duration-150 cursor-pointer active:scale-95 text-[#fdfffc] font-bold"
          >
            Preview
          </button>
        </div>

        <div className="result-container">
          <div
            style={{ backgroundColor: color ? color : "#ffffff" }}
            className="h-40 rounded transform transition-all duration-150 border-4 border-white"
          ></div>
        </div>

        <div>
          <p className="text-xl font-bold text-[#fdfffc]">
            Selected Color: {color}
          </p>
        </div>
      </div>
    </>
  );
};

export default ColorPreview;
