import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import { AppColors } from "../Constants/AppColors";

const AppButton = ({ text, primary = false, secondary = false }) => {
  if (primary) {
    return (
      <TouchableOpacity
        style={[styles.container, { backgroundColor: AppColors.primary }]}
      >
        <Text style={{ fontSize: s(17), color: "white" }}>{text}</Text>
      </TouchableOpacity>
    );
  }
  if (secondary) {
    return (
      <TouchableOpacity
        style={[styles.container, { backgroundColor: "white" }]}
      >
        <Text style={{ fontSize: s(15), color: AppColors.primary }}>
          {text}
        </Text>
      </TouchableOpacity>
    );
  }
};

export default AppButton;

const styles = StyleSheet.create({
  container: {
    paddingVertical: vs(10),
    width: "80%",
    marginBottom: vs(10),
    borderRadius: s(10),
    justifyContent: "center",
    alignItems: "center",
  },
});
