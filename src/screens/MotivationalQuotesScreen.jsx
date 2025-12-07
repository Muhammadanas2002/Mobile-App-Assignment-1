import React from "react";
import { View, ActivityIndicator } from "react-native";
import useFetchQuote from "../hooks/useFetchQuote";
import QuoteCard from "../components/QuoteCard";

export default function MotivationalQuotesScreen() {
  const { quote, loading } = useFetchQuote();

  return (
    <View style={{ padding: 20 }}>
      {loading ? <ActivityIndicator size="large" /> : <QuoteCard quote={quote} />}
    </View>
  );
}
