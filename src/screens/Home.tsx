import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { NavigationProp } from "@react-navigation/core";

import { StackParamList } from "../../App";
import { decrement, increment } from "../redux/slices/counterSlice";
import { useAppDispatch, useAppSelector } from "../util/hooks";
import Github from "../components/Github";

const HomeScreen = ({
  navigation,
}: {
  navigation: NavigationProp<StackParamList>;
}) => {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <View style={styles.container}>
      <Text>Home Screen</Text>
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate("Details")}
      />
      <Text>Redux count: {count}</Text>
      <View style={styles.counterActions}>
        <Button title="Decrement" onPress={() => dispatch(decrement())} />
        <Button title="Increment" onPress={() => dispatch(increment())} />
      </View>
      <Github />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  counterActions: { flexDirection: "row", marginVertical: 20 },
});

export default HomeScreen;
