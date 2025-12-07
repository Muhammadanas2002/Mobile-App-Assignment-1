import React, { createContext, useState } from "react";
import { initialExercises } from "../data/exercises";

export const ExerciseContext = createContext();

export const ExerciseProvider = ({ children }) => {
  const [exercises, setExercises] = useState(initialExercises);

  const addExercise = (exercise) => {
    setExercises([...exercises, exercise]);
  };

  return (
    <ExerciseContext.Provider value={{ exercises, addExercise }}>
      {children}
    </ExerciseContext.Provider>
  );
};
