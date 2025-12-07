import React, { useState, useContext } from "react";
import { View, TextInput, Button, Alert } from "react-native";
import { ExerciseContext } from "../context/ExerciseContext";

export default function AddExerciseScreen({ navigation }) {
  const { addExercise } = useContext(ExerciseContext);

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState("");

  const handleAdd = () => {
    // Trim values to avoid spaces only
    if (!title.trim() || !desc.trim() || !image.trim()) {
      Alert.alert("All fields are required", "Please fill in all fields before adding.");
      return;
    }

    const newExercise = {
      id: Date.now().toString(),
      title: title.trim(),
      description: desc.trim(),
      image: image.trim(),
      completed: false // optional if you track completion
    };

    addExercise(newExercise);
    navigation.goBack();
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Title"
        style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        placeholder="Description"
        style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
        value={desc}
        onChangeText={setDesc}
      />
      <TextInput
        placeholder="Image URL"
        style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
        value={image}
        onChangeText={setImage}
      />

      <Button title="Add Exercise" onPress={handleAdd} />
    </View>
  );
}
