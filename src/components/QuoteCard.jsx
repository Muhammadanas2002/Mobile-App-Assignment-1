import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function QuoteCard({ quote }) {
  return (
    <View style={styles.card}>
      <Text style={styles.text}>{quote}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 3,
    marginTop: 20
  },
  text: {
    fontSize: 18,
    fontStyle: "italic"
  }
});
