import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import AppSafeView from "./Src/Components/AppSafeView";
import { NavigationContainer } from "@react-navigation/native";
import MainAppNavigation from "./Src/Navigationn/MainAppNavigation";
import { Provider } from "react-redux";
import Store from "./Src/Redux/Store";
export default function App() {
  return (
    <>
      {/* <View style={{ backgroundColor: "black" }}></View> */}
      <AppSafeView>
        <Provider store={Store}>
          <NavigationContainer>
            <MainAppNavigation />
          </NavigationContainer>
        </Provider>
      </AppSafeView>
    </>
  );
}

const styles = StyleSheet.create({});
