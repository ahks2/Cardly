import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import AppTextInput from "../../Components/AppTextInput";
import AppButton from "../../Components/AppButton";
import { AppColors } from "../../Constants/AppColors";
import { s, vs } from "react-native-size-matters";
import AppLoadingButton from "../../Components/AppLoadingButton";
import { useDispatch } from "react-redux";
import { loginsuccess } from "../../Redux/Slicers/AuthSlicer";

const SignUp = ({ setAuthScreen }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const Handle_Register = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        "https://cardly.webwaki.ir/api/auth/signup.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name,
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
        setLoading(false);
        Alert.alert("Registration Failed", data.message);
      }
    } catch (e) {
      console.log(e);
      Alert.alert("Network error; Please try again");
      setLoading(false);
    }
  };
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <TextInput
        placeholder="name"
        style={styles.TextInputs}
        onChangeText={setName}
      />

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
        <AppButton primary text="Register" onPress={() => Handle_Register()} />
      )}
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
