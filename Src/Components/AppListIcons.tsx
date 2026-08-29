import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { s } from "react-native-size-matters";
import { AppColors } from "../Constants/AppColors";

const AppListIcons = ({ text }) => {
  return (
    <TouchableOpacity
      style={{
        padding: s(10),
        width: "90%",
        backgroundColor: AppColors.white,
      }}
    >
      <Text style={{ fontSize: s(15) }}>{text}</Text>
    </TouchableOpacity>
  );
};

export default AppListIcons;

const styles = StyleSheet.create({});
