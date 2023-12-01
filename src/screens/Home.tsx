import { NavigationProp } from "@react-navigation/core";
import React from "react";

import Github from "@/components/Github";
import { useAppDispatch, useAppSelector } from "@/util/hooks";
import { StackParamList } from "@/navigation/types";
import { selectCount, decrement, increment } from "@/redux/slices/counterSlice";
import Box from "@/components/Box";
import Text from "@/components/Text";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Image from "@/components/Image";
import { useTheme } from "@shopify/restyle";
import { Theme } from "@/util/theme";

interface HomeScreenProps {
  navigation: NavigationProp<StackParamList>;
}

const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const theme = useTheme<Theme>();

  const count = useAppSelector(selectCount);
  const dispatch = useAppDispatch();

  const apiUrl = process.env.EXPO_PUBLIC_API_URL;

  return (
    <Box
      flex={1}
      alignItems="center"
      justifyContent="center"
      style={{
        backgroundColor: theme.colors.mainBackground,
      }}
    >
      <Card variant="elevated" gap={"sm"}>
        <Text variant="card">Home Screen</Text>
        <Text variant="card">API URL: {apiUrl}</Text>
        <Button
          label="Go to Details"
          onPress={() => navigation.navigate("Details")}
          variant="secondary"
        />
      </Card>
      <Text>Redux count: {count}</Text>
      <Box flexDirection="row" marginVertical="xl">
        <Button
          label="Decrement"
          onPress={() => dispatch(decrement())}
          isDisabled={count === 0}
        />
        <Button label="Increment" onPress={() => dispatch(increment())} />
      </Box>
      <Github />
      <Image
        width={200}
        height={200}
        source="https://picsum.photos/seed/200/3000/2000"
        contentFit="contain"
      />
    </Box>
  );
};

export default HomeScreen;
