import React, { useState } from "react";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";

function App() {
  const [exercise, setExercise] = useState(null);

  const list = [
    { name: "Push Ups", type: "rep" },
    { name: "Plank", type: "time" },
    { name: "Sit Ups", type: "rep" }
  ];

  if (exercise) {
    if (exercise.type === "rep") {
      return <RepetitionExercise name={exercise.name} />;
    } else {
      return <DurationExercise name={exercise.name} />;
    }
  }

  return (
    <div>
      <h1>Exercise Tracker</h1>

      {list.map((e, i) => (
        <button key={i} onClick={() => setExercise(e)}>
          {e.name}
        </button>
      ))}
    </div>
  );
}

export default App;