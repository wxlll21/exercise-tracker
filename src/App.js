import React, { useState } from "react";
import DurationExercise from "./components/DurationExercise";
import RepetitionExercise from "./components/RepetitionExercise";

function App() {
  const [selectedExercise, setSelectedExercise] = useState(null);

  const exercises = [
    { name: "Push Ups", type: "repetition" },
    { name: "Running", type: "duration" },
    { name: "Plank", type: "duration" }
  ];

  const renderExercise = () => {
    if (!selectedExercise) {
      return (
        <div>
          <h1>Exercise Menu</h1>
          {exercises.map((exercise, index) => (
            <button
              key={index}
              onClick={() => setSelectedExercise(exercise)}
              style={{ display: "block", margin: "10px" }}
            >
              {exercise.name}
            </button>
          ))}
        </div>
      );
    }

    if (selectedExercise.type === "repetition") {
      return <RepetitionExercise name={selectedExercise.name} />;
    }

    if (selectedExercise.type === "duration") {
      return <DurationExercise name={selectedExercise.name} />;
    }
  };

  return <div>{renderExercise()}</div>;
}

export default App;
