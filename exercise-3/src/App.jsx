import React from "react";
import { useState } from "react";
function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState("");
  const [isError, setIsError] = useState(false);


  /* You will need some function to handle the key pressed and button events */
  const onA = (event) => {
    setA(event.target.value);
  };

  const onB = (event) => {
    setB(event.target.value);
  };

  const onCompute = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    if (isNaN(numA) || isNaN(numB)) {
      setResult("A and B is not number");
      setIsError(true);
    } else {
      setResult(numA + numB);
      setIsError(false);
    }
  };
  function getResultColor() {
    return isError ? "error" : "";
  }


  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* When Compute button is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input value={result} disabled className={getResultColor()}/>
      <button onClick={onCompute}>Compute</button>

    </main>
  );
}

export default App;
