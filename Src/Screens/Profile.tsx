import { StyleSheet, Text, View, TextInput, Button } from "react-native";
import React from "react";
import LogIn from "./Login/LogIn";
import SignUp from "./Login/SignUp";
import AppListIcons from "../Components/AppListIcons";
import { AppColors } from "../Constants/AppColors";
import { vs } from "react-native-size-matters";

const Profile = () => {
  // const user = null;
  // if (!user) {
  //   return <LogIn />;
  // }
  //   if(!user){
  //   return <SignUp/>
  // }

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
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({});
