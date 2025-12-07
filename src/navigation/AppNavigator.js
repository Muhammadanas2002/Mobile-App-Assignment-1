import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import HomeScreen from "../screens/HomeScreen";
import ExerciseDetailScreen from "../screens/ExerciseDetailScreen";
import AddExerciseScreen from "../screens/AddExerciseScreen";
import CompletedExercisesScreen from "../screens/CompletedExercisesScreen";
import MotivationalQuotesScreen from "../screens/MotivationalQuotesScreen";

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={ExerciseDetailScreen} />
        <Stack.Screen name="AddExercise" component={AddExerciseScreen} />
        <Stack.Screen name="Completed" component={CompletedExercisesScreen} />
        <Stack.Screen name="Quotes" component={MotivationalQuotesScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
