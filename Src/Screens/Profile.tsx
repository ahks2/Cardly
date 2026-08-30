import { StyleSheet, Text, View, TextInput, Button } from "react-native";
import React, { useState } from "react";
import LogIn from "./Login/LogIn";
import SignUp from "./Login/SignUp";
import AppListIcons from "../Components/AppListIcons";
import { AppColors } from "../Constants/AppColors";
import { s, vs } from "react-native-size-matters";
import AppButton from "../Components/AppButton";

const Profile = () => {
  const [user, setUser] = useState("logIn");
  if (user === "logIn") {
    return <LogIn setUser={setUser} />;
  }
  if (user == "signUp") {
    return <SignUp setUser={setUser} />;
  }
  if (user == "profile") {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: AppColors.background,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ marginBottom: vs(10) }}>User</Text>
        <AppListIcons text="Study Settings" />
        <AppButton
          style={{ marginTop: vs(10) }}
          text="logout"
          secondary
          onPress={() => setUser("logIn")}
        />
      </View>
    );
  }
};

export default Profile;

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
