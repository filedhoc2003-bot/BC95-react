import React, { useState } from "react";

const BTCar = () => {
  const [imgSrc, setImgSrc] = useState("./img/CarBasic/products/black-car.jpg");
  const imgBlack = () => {
    setImgSrc("./img/CarBasic/products/black-car.jpg");
  };
  const imgRed = () => {
    setImgSrc("./img/CarBasic/products/red-car.jpg");
  };
  const imgSilver = () => {
    setImgSrc("./img/CarBasic/products/silver-car.jpg");
  };
  const imgSteel = () => {
    setImgSrc("./img/CarBasic/products/steel-car.jpg");
  };
  const imgAuto = () => {
    setImgSrc("./img/CarBasic/products/black-car.jpg");
    setImgSrc("./img/CarBasic/products/red-car.jpg");
    setImgSrc("./img/CarBasic/products/silver-car.jpg");
    setImgSrc("./img/CarBasic/products/steel-car.jpg");
  };

  return (
    <div>
      <h1>Bài Tập Car</h1>
      <div className="grid grid-cols-13 gap-5 ">
        <div className="col-span-6">
          <img className="w-full" src={imgSrc} alt="" />
        </div>
        <div className="col-span-6 space-x-5">
          <button
            onClick={imgRed}
            className="bg-red-300 hover:bg-red-500 px-3 py-2 text-white"
          >
            red
          </button>
          <button
            onClick={imgBlack}
            className="bg-black hover:bg-blue-950 px-3 py-2 text-white"
          >
            black
          </button>
          <button
            onClick={imgSilver}
            className="bg-blue-300 hover:bg-blue-500 px-3 py-2 text-white"
          >
            silver
          </button>
          <button
            onClick={imgSteel}
            className="bg-gray-300 hover:bg-gray-500 px-3 py-2 text-white"
          >
            steel
          </button>
          <button
            onClick={imgSteel}
            className="bg-green-300 hover:bg-gray-500 px-3 py-2 text-white"
          >
            steel
          </button>
          <button
            onClick={imgAuto}
            className="bg-green-300 hover:bg-green-500 px-3 py-2 text-white"
          >
            auto color
          </button>
        </div>
      </div>
    </div>
  );
};

export default BTCar;
