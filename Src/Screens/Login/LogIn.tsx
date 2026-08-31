import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";
import { s, vs } from "react-native-size-matters";
import AppButton from "../../Components/AppButton";
import { AppColors } from "../../Constants/AppColors";
import { useNavigation } from "@react-navigation/native";
import AppLoadingButton from "../../Components/AppLoadingButton";
import { useDispatch } from "react-redux";
import { loginsuccess } from "../../Redux/Slicers/AuthSlicer";

const LogIn = ({ setAuthScreen }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const handleLogIn = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "https://cardly.webwaki.ir/api/auth/login.php",
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            email: email.toLowerCase(),
            password: password,
          }),
        },
      );
      const data = await response.json();

      if (response.ok && data.status === "success") {
        setLoading(false);
        dispatch(loginsuccess(data.user.name));
        setAuthScreen("profile");
      } else {
        Alert.alert("Login Failed", data.message || "Invalid credentials.");
        setLoading(false);
      }
    } catch (e) {
      console.log(e);
      setLoading(false);
    }
  };
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <TextInput
        placeholder="email"
        style={styles.TextInputs}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="password"
        style={styles.TextInputs}
        onChangeText={setPassword}
      />
      {loading ? (
        <AppLoadingButton />
      ) : (
        <AppButton primary text="Log in" onPress={() => handleLogIn()} />
      )}
      <AppButton
        secondary
        text="Sign up"
        onPress={() => setAuthScreen("signup")}
      />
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
