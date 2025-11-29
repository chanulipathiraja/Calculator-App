// import { useRef, useState } from "react";
// import "./App.css";

// function Cal() {
//   const inputRef = useRef(null);
//   const resultRef = useRef(null);
//   const [result, setResult] = useState(0);

//   // Append numbers when clicking keypad buttons
//   const handleNumberClick = (num) => {
//     inputRef.current.value = (inputRef.current.value || "") + num;
//   };

//   const plus = (e) => {
//     e.preventDefault();
//     setResult((result) => result + Number(inputRef.current.value));
//   };

//   const minus = (e) => {
//     e.preventDefault();
//     setResult((result) => result - Number(inputRef.current.value));
//   };

//   const times = (e) => {
//     e.preventDefault();
//     setResult((result) => result * Number(inputRef.current.value));
//   };

//   const divide = (e) => {
//     e.preventDefault();
//     setResult((result) => result / Number(inputRef.current.value));
//   };

//   const resetInput = (e) => {
//     e.preventDefault();
//     inputRef.current.value = "";
//   };

//   const resetResult = (e) => {
//     e.preventDefault();
//     setResult(0);
//   };

//   return (
//     <div className="App">
//       <div>
//         <h1>Simplest Working Calculator</h1>
//       </div>
//       <form>
//         <p ref={resultRef}>{result}</p>

//         <input
//           ref={inputRef}
//           type="text"
//           placeholder="Type a number"
//         />

//         {/* NUMBER KEYPAD */}
//         <div style={{ marginTop: "10px" }}>
//           {[1,2,3,4,5,6,7,8,9,0].map((n) => (
//             <button
//               key={n}
//               onClick={(e) => {
//                 e.preventDefault();
//                 handleNumberClick(n);
//               }}
//             >
//               {n}
//             </button>
//           ))}
//         </div>

//         <div style={{ marginTop: "10px" }}>
//           <button onClick={plus}>+</button>
//           <button onClick={minus}>-</button>
//           <button onClick={times}>*</button>
//           <button onClick={divide}>/</button>
//           <button onClick={resetInput}>Reset Input</button>
//           <button onClick={resetResult}>Reset Result</button>
//         </div>
//       </form>
//     </div>
//   );
// }

// export default Cal;



import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(0);
  const [operation, setOperation] = useState(null);

  const handleNumberClick = (num) => {
    setInput((prev) => prev + num);
  };

  const decimal = () => {
    if (!input.includes(".")) {
      setInput((prev) => prev + ".");
    }
  };

  const applyOperation = () => {
    const val = Number(input);
    if (operation === "+") setResult((r) => r + val);
    if (operation === "-") setResult((r) => r - val);
    if (operation === "*") setResult((r) => r * val);
    if (operation === "/") setResult((r) => (val === 0 ? r : r / val));
    
  };

  const chooseOperation = (op) => {
    if (input !== "") {
      if (operation) applyOperation();
      else setResult(Number(input));
    }
    setOperation(op);
    setInput("");
  };

  const resetInput = () => setInput("");
  const resetResult = () => {
    setResult(0);
    setInput("");
    setOperation(null);
  };

  return (
    <div className="App">
      <div className="calc-container">
        <h1 className="title">Calculator</h1>

        <div className="display">
          <div className="result">{result}</div>
          <input className="input" value={input} readOnly />
        </div>

        <div className="keypad">
          {[1,2,3,4,5,6,7,8,9,0].map((n) => (
            <button key={n} className="key number" onClick={() => handleNumberClick(n)}>
              {n}
            </button>
          ))}
        </div>

        <div className="ops">
          <button className="key op" onClick={() => chooseOperation("+")}>+</button>
          <button className="key op" onClick={() => chooseOperation("-")}>-</button>
          <button className="key op" onClick={() => chooseOperation("*")}>*</button>
          <button className="key op" onClick={() => chooseOperation("/")}>/</button>
          <button className="key op" onClick={decimal}>.</button>
          <button className="key op1" onClick={() => chooseOperation("=")}>=</button>
        </div>

        <div className="controls">
          <button className="key ctrl" onClick={resetInput}>Reset Input</button>
          <button className="key ctrl" onClick={resetResult}>Reset Result</button>
        </div>
      </div>
    </div>
  );
}

export default App;
