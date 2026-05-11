import React from "react";
import Card from "./Cart";

const Content = () => {
  // để render nhiều card => map() để render ra UI
  // VD: giả sử mình có 1 mảng dữ liệu như sau:
  return (
    <div classname="bg-blue-300 flex justify-center items-center py-5 text-3xl gap-3">
      <div className="max-w-screen-xl mx-auto p-5 sm:p-10 md:p-16">
        <div className="grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 gap-10">
          <Card />
          <Card />
          <Card />
        </div>
      </div>
    </div>
  );
};

export default Content;
