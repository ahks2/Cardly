import { StyleSheet, Text, View, TextInput, Button } from "react-native";
import React, { useState } from "react";
import LogIn from "./Login/LogIn";
import SignUp from "./Login/SignUp";
import AppListIcons from "../Components/AppListIcons";
import { AppColors } from "../Constants/AppColors";
import { s, vs } from "react-native-size-matters";
import AppButton from "../Components/AppButton";
import { useDispatch, useSelector } from "react-redux";
import { logoutsuccess } from "../Redux/Slicers/AuthSlicer";

const Profile = () => {
  const name = useSelector((state) => state.auth.name);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const [authScreen, setAuthScreen] = useState();
  const dispatch = useDispatch();
  if (!isLoggedIn) {
    if (authScreen === "signup") {
      return <SignUp setAuthScreen={setAuthScreen} />;
    } else {
      return <LogIn setAuthScreen={setAuthScreen} />;
    }
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: AppColors.background,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ marginBottom: vs(10) }}>{name || "User"}</Text>
      <AppListIcons text="Study Settings" />
      <AppButton
        style={{ marginTop: vs(10) }}
        text="logout"
        secondary
        onPress={() => dispatch(logoutsuccess())}
      />
    </View>
  );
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
