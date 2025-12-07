import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";

export default function ExerciseCard({ exercise }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: exercise.image }} style={styles.img} />
      <Text style={styles.desc}>{exercise.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 10,
    backgroundColor: "white",
    borderRadius: 10,
    elevation: 4
  },
  img: {
    width: "100%",
    height: 200,
    borderRadius: 10
  },
  desc: {
    marginTop: 10,
    fontSize: 16
  }
});
