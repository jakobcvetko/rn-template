import { NavigationProp } from "@react-navigation/core";
import React from "react";
import { ScrollView } from "react-native";

import Counter from "../components/Counter";

import Box from "@/components/Box";
import Image from "@/components/Image";
import Button from "@/components/buttons/Button";
import Text from "@/components/text/Text";
import { StackParamList } from "@/navigation/types";

interface HomeScreenProps {
  navigation: NavigationProp<StackParamList>;
}

const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL;

  return (
    <ScrollView>
      <Box flex={1} alignItems="center" justifyContent="center" gap="2" mt="2">
        <Box gap="2">
          <Text variant="body-4-prominent-2-italic">ENV API URL: {apiUrl}</Text>
          <Image
            width={200}
            height={200}
            source="https://picsum.photos/seed/200/3000/2000"
            contentFit="contain"
          />
        </Box>
        <Counter />
        <Button
          label="Go to Repository"
          onPress={() => navigation.navigate("Repository")}
          variant="secondary"
        />
      </Box>
    </ScrollView>
  );
};

export default HomeScreen;
