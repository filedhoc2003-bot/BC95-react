import { useState } from "react";

function App() {
  // tham số 1: state: nơi chứa giá trị của biến
  // tham số 2: setState; để để thay đổi giá trị của state => render lại UI
  const [number, setNumber] = useState(1);

  // binding data
  // C1: define function riêng để thay đổi state
  const handleIncrease = () => {
    setNumber(number + 1);
  };
  const giamNumber = () => {
    setNumber(number - 1);
  };
  return (
    <>
      {/* nơi chưa con số: state */}
      <h1 className="flex items-center justify-center text-4xl font-medium mb-10">
        {number}
      </h1>
      {/* button + -  */}
      <div className="flex justify-center gap-3">
        <button
          className="bg-blue-300 hover:bg-blue-500 rounded px-3 py-2 text-white"
          onClick={
            // defail cái function riêng để thay đổi state
            // handleIncrease
            // LƯU Ý: chỉ khi nào click vào button mới gọi hàm

            // cách 2: define function trực tiếp bên trong onclick
            () => setNumber(number + 1)
          }
        >
          +
        </button>
        <button
          className="bg-red-300 hover:bg-red-500 rounded px-3 py-2 text-white"
          // cách 1:
          onClick={giamNumber}
        >
          -
        </button>
        <button
          className="bg-red-300 hover:bg-red-500 rounded px-3 py-2 text-white"
          // cách 1:
          onClick={() => {
            setNumber(0);
          }}
        >
          Reset
        </button>
      </div>
    </>
  );
}

export default App;
