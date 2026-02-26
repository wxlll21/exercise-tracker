import React, { useState } from "react";

function RepetitionExercise({ name, goBack }) {
  const [count, setCount] = useState(0);
  

  return (
    <div>
      <button onClick={goBack}>⬅ Back</button>

      <h1>{name}</h1>
      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>+1 Rep</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default RepetitionExercise;