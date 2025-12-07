import React, { useContext } from "react";
import { View, FlatList } from "react-native";
import { CompletedContext } from "../context/CompletedContext";
import ExerciseItem from "../components/ExerciseItem";

export default function CompletedExercisesScreen() {
  const { completed } = useContext(CompletedContext);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={completed}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ExerciseItem item={item} />}
      />
    </View>
  );
}
