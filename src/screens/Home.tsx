import { NavigationProp } from "@react-navigation/core";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import Constants from "expo-constants";
import { Image } from "expo-image";

import Github from "../components/Github";
import { StackParamList } from "../navigation/types";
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

  const apiUrl = Constants.expoConfig?.extra?.apiUrl;

  return (
    <View style={styles.container}>
      <Text>Home Screen</Text>
      <Text>API URL: {apiUrl}</Text>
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
      <Image
        style={styles.image}
        source="https://picsum.photos/seed/200/3000/2000"
        contentFit="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  counterActions: { flexDirection: "row", marginVertical: 20 },
  image: {
    width: 200,
    height: 200,
  },
});

export default HomeScreen;
