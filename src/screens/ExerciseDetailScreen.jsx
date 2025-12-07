import React, { useContext } from "react";
import { View, Button } from "react-native";
import ExerciseCard from "../components/ExerciseCard";
import { CompletedContext } from "../context/CompletedContext";

export default function ExerciseDetailScreen({ route }) {
  const { exercise } = route.params;
  const { markCompleted } = useContext(CompletedContext);

  return (
    <View style={{ padding: 20 }}>
      <ExerciseCard exercise={exercise} />

      <Button title="Mark as Completed" onPress={() => markCompleted(exercise)} />
    </View>
  );
}
