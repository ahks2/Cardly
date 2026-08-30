import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import AppButton from "../../Components/AppButton";
import { AppColors } from "../../Constants/AppColors";
import { useNavigation } from "@react-navigation/native";

const LogIn = ({ setUser }) => {
  const navigation = useNavigation();
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <TextInput placeholder="email" style={styles.TextInputs} />
      <TextInput placeholder="password" style={styles.TextInputs} />
      <AppButton primary text="Log in" onPress={() => setUser("profile")} />
      <AppButton secondary text="Sign up" onPress={() => setUser("signUp")} />
    </View>
  );
};

export default LogIn;

const styles = StyleSheet.create({
  TextInputs: {
    height: vs(40),
    width: "80%",
    marginBottom: vs(10),
    borderRadius: s(10),
    padding: s(10),
    backgroundColor: AppColors.white,
  },
  ButtonPrimary: {
    height: vs(30),
    width: "80%",
    backgroundColor: "purple",
    marginBottom: vs(10),
    borderRadius: s(10),
  },
  ButtonSecondary: {
    height: vs(30),
    width: "80%",
    backgroundColor: "grey",
    marginBottom: vs(10),
    borderRadius: s(10),
  },
});
