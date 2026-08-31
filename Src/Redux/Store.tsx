import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { configureStore } from "@reduxjs/toolkit";
import AuthSlicer from "./Slicers/AuthSlicer";

const Store = configureStore({
  reducer: {
    auth: AuthSlicer,
  },
});

export default Store;

const styles = StyleSheet.create({});
