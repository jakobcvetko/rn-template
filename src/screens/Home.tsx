import { NavigationProp } from "@react-navigation/core";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import Github from "../components/Github";
import { StackParamList } from "../navgation/types";
import {
  decrement,
  increment,
  selectCount,
} from "../redux/slices/counterSlice";
import { useAppDispatch, useAppSelector } from "../util/hooks";

interface HomeScreenProps {
  navigation: NavigationProp<StackParamList>;
}

const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const count = useAppSelector(selectCount);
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
