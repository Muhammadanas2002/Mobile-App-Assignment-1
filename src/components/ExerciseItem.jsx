import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function ExerciseItem({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      <Text style={styles.title}>{item.title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 15,
    backgroundColor: "#eee",
    marginVertical: 8,
    borderRadius: 10
  },
  title: {
    fontSize: 18,
    fontWeight: "600"
  }
});
