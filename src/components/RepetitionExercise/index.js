import React, { useState } from "react";

function RepetitionExercise({ name }) {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div>
      <h1>{name}</h1>
      <h2>{count}</h2>
      <button onClick={increment}>+1 Rep</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default RepetitionExercise;