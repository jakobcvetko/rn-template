import { NavigationProp } from "@react-navigation/core";
import React from "react";

import { StackParamList } from "@/navigation/types";
import Box from "@/components/Box";
import Text from "@/components/Text";
import Button from "@/components/button/Button";
import Card from "@/components/card/Card";
import Image from "@/components/Image";
import { useTheme } from "@shopify/restyle";
import { Theme } from "@/utils/theme";
import Counter from "../components/Counter";
import { ScrollView } from "react-native";

interface HomeScreenProps {
  navigation: NavigationProp<StackParamList>;
}

const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const theme = useTheme<Theme>();

  const apiUrl = process.env.EXPO_PUBLIC_API_URL;

  return (
    <ScrollView>
      <Box
        flex={1}
        alignItems="center"
        justifyContent="center"
        style={{
          backgroundColor: theme.colors.mainBackground,
        }}
        gap="md"
      >
        <Card variant="elevated" gap={"sm"}>
          <Text variant="card">ENV API URL: {apiUrl}</Text>
          <Image
            width={200}
            height={200}
            source="https://picsum.photos/seed/200/3000/2000"
            contentFit="contain"
          />
        </Card>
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
