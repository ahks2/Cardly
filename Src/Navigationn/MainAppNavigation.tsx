import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BottomTabsNavigation from "./BottomTabsNavigation";

const Stack = createNativeStackNavigator();
const MainAppNavigation = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="BottomTabsNavigation"
        component={BottomTabsNavigation}
      />
    </Stack.Navigator>
  );
};

export default MainAppNavigation;

const styles = StyleSheet.create({});
