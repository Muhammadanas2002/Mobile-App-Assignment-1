import React from "react";
import AppNavigator from "./src/navigation/AppNavigator.js";
import { ExerciseProvider } from "./src/context/ExerciseContext.js";
import { CompletedProvider } from "./src/context/CompletedContext.js";

export default function App() {
  return (
    <ExerciseProvider>
      <CompletedProvider>
        <AppNavigator />
      </CompletedProvider>
    </ExerciseProvider>
  );
}