import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { AppColors } from "../Constants/AppColors";
import { s, vs } from "react-native-size-matters";

const AppLoadingButton = () => {
  return (
    <TouchableOpacity
      style={[styles.loadingContainer, { backgroundColor: AppColors.primary }]}
    >
      <ActivityIndicator color={AppColors.white} />
    </TouchableOpacity>
  );
};

export default AppLoadingButton;

const styles = StyleSheet.create({
  loadingContainer: {
    paddingVertical: vs(10),
    width: "80%",
    marginBottom: vs(10),
    borderRadius: s(10),
    justifyContent: "center",
    alignItems: "center",
  },
});
