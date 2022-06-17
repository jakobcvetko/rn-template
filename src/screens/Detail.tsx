import { NavigationProp } from "@react-navigation/core";
import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { StackParamList } from "../../App";

const DetailsScreen = ({
  navigation,
}: {
  navigation: NavigationProp<StackParamList>;
}) => {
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
