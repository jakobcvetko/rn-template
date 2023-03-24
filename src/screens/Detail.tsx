import { NavigationProp } from "@react-navigation/core";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { StackParamList } from "../navigation/types";

interface DetailsScreenProps {
  navigation: NavigationProp<StackParamList>;
}

const DetailsScreen = ({ navigation }: DetailsScreenProps) => {
  return (
    <View style={styles.container}>
      <Text>Details Screen</Text>
      <Button title="Go to Home" onPress={() => navigation.navigate("Home")} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
});

export default DetailsScreen;
