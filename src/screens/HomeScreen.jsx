import React, { useContext } from "react";
import { View, FlatList, Button } from "react-native";
import { ExerciseContext } from "../context/ExerciseContext";
import ExerciseItem from "../components/ExerciseItem";

export default function HomeScreen({ navigation }) {
  const { exercises } = useContext(ExerciseContext);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button title="Add Exercise" onPress={() => navigation.navigate("AddExercise")} />
      <Button title="Completed Exercises" onPress={() => navigation.navigate("Completed")} />
      <Button title="Motivational Quotes" onPress={() => navigation.navigate("Quotes")} />

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ExerciseItem
            item={item}
            onPress={() => navigation.navigate("Details", { exercise: item })}
          />
        )}
      />
    </View>
  );
}
