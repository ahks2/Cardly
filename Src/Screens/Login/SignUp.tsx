import { StyleSheet, Text, TextInput, View } from "react-native";
import React from "react";
import AppTextInput from "../../Components/AppTextInput";
import AppButton from "../../Components/AppButton";
import { AppColors } from "../../Constants/AppColors";
import { s, vs } from "react-native-size-matters";

const SignUp = ({ setUser }) => {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <TextInput placeholder="name" style={styles.TextInputs} />

      <TextInput placeholder="email" style={styles.TextInputs} />
      <TextInput placeholder="password" style={styles.TextInputs} />
      <AppButton primary text="Register" onPress={() => setUser("profile")} />
    </View>
  );
};

export default SignUp;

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
