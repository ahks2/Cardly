import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import AppSafeView from "./Src/Components/AppSafeView";
import { NavigationContainer } from "@react-navigation/native";
import MainAppNavigation from "./Src/Navigationn/MainAppNavigation";

export default function App() {
  return (
    <>
      {/* <View style={{ backgroundColor: "black" }}></View> */}
      <AppSafeView>
        <NavigationContainer>
          <MainAppNavigation />
        </NavigationContainer>
      </AppSafeView>
    </>
  );
}

const styles = StyleSheet.create({});
