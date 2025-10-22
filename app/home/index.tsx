import { type NativeStackHeaderProps } from "@react-navigation/native-stack";
import { useNavigation, useRouter } from "expo-router";
import React, { useEffect } from "react";

import Box from "../../components/Box";
import Image from "../../components/Image";
import Button from "../../components/buttons/Button";
import Tooltip from "../../components/messages/Tooltip";
import TopNav from "../../components/navigation/TopNav";
import Text from "../../components/text/Text";
import Counter from "../../modules/auth/components/Counter";

const Home = () => {
  const router = useRouter();
  const apiUrl = process.env.EXPO_PUBLIC_API_URL;

  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: "Home Screen",
      header: (props: NativeStackHeaderProps) => <TopNav variant="center" {...props} title="Home" />,
    });
  }, [navigation]);

  return (
    <Box flex={1} alignItems="center" justifyContent="flex-start" gap="2" backgroundColor="elevation-background">
      <Box gap="2" mt="2">
        <Text variant="body-4-prominent-2-italic">ENV API URL: {apiUrl}</Text>
        <Image width={200} height={200} source="https://picsum.photos/seed/200/3000/2000" contentFit="contain" />
      </Box>
      <Counter />
      <Box flexDirection="row" marginVertical="4" gap="4">
        <Button label="Go to Flowers List" onPress={() => router.push("/flower-list")} variant="secondary" />
        <Button label="Tab navigation" onPress={() => router.push("(tabs)")} variant="outlined" />
      </Box>
      <Box mt="12" justifyContent="flex-start" alignItems="flex-start" width="100%" px="6">
        <Tooltip position="top" text="Lorem ipsum text, this is our custom tooltip.">
          <Box justifyContent="center" alignItems="center">
            <Text>Tooltip example</Text>
          </Box>
        </Tooltip>
      </Box>
    </Box>
  );
};

export default Home;
