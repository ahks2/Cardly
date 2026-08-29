import { StyleSheet, Text, View } from "react-native";
import React, { Children } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { AppColors } from "../Constants/AppColors";

const AppSafeView = ({ children }) => {
  return (
    <SafeAreaProvider style={{ backgroundColor: AppColors.background }}>
      <SafeAreaView
        edges={["top"]}
        style={{ flex: 1, backgroundColor: AppColors.background }}
      >
        {children}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default AppSafeView;

const styles = StyleSheet.create({});
