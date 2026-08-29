import { StyleSheet, Text, TextInput, View } from "react-native";
import React from "react";
import { AppColors } from "../Constants/AppColors";
import { s, vs } from "react-native-size-matters";

const AppTextInput = ({ placeholder, style = "" }) => {
  return (
    <TextInput placeholder={placeholder} style={[styles.TextInputs, style]} />
  );
};

export default AppTextInput;

const styles = StyleSheet.create({
  TextInputs: {
    height: vs(40),
    width: "80%",
    marginBottom: vs(10),
    borderRadius: s(10),
    padding: s(10),
    backgroundColor: AppColors.white,
  },
});
