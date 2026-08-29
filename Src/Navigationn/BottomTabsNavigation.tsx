import { StyleSheet, Text, View } from "react-native";
import React, { Profiler } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Home from "../Screens/Home";
import Profile from "../Screens/Profile";

const Tabs = createBottomTabNavigator();
const BottomTabsNavigation = () => {
  return (
    <Tabs.Navigator screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="Home" component={Home} />
      <Tabs.Screen name="Profile" component={Profile} />
    </Tabs.Navigator>
  );
};

export default BottomTabsNavigation;

const styles = StyleSheet.create({});
