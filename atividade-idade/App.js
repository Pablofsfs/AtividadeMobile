import React from "react";
import { View, StyleSheet } from "react-native";
import InputData from "./src/InputData";

export default function App() {
  return (
    <>
      <View style={styles.container}>
        <InputData />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
