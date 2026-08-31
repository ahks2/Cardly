import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  name: null,
  isLoggedIn: false,
};
const AuthSlicer = createSlice({
  name: "AuthSlicer",
  initialState: initialState,
  reducers: {
    loginsuccess: (state, action) => {
      ((state.name = action.payload), (state.isLoggedIn = true));
    },
    logoutsuccess: (state) => {
      ((state.name = null), (state.isLoggedIn = false));
    },
  },
});

export const { loginsuccess, logoutsuccess } = AuthSlicer.actions;
export default AuthSlicer.reducer;

const styles = StyleSheet.create({});
