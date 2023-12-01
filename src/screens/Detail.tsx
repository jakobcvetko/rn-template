import React from "react";
import { NavigationProp } from "@react-navigation/core";
import { StackParamList } from "@/navigation/types";
import Box from "@/components/Box";
import Text from "@/components/Text";
import Button from "@/components/Button";

interface DetailsScreenProps {
  navigation: NavigationProp<StackParamList>;
}

const DetailsScreen = ({ navigation }: DetailsScreenProps) => {
  return (
    <Box flex={1} alignItems="center" justifyContent="center">
      <Text>Details Screen</Text>
      <Button label="Go to Home" onPress={() => navigation.navigate("Home")} />
    </Box>
  );
};

export default DetailsScreen;
