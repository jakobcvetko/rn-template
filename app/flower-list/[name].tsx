import { type NativeStackHeaderProps } from "@react-navigation/native-stack";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { useEffect } from "react";
import { Text } from "react-native";

import Box from "@/components/Box";
import TopNav from "@/components/navigation/TopNav";

const FlowerDetails = () => {
  const { name } = useLocalSearchParams<{ name: string }>();

  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      header: (props: NativeStackHeaderProps) => <TopNav variant="side" {...props} title="Flower details" />,
    });
  }, [navigation]);

  return (
    <Box flex={1} backgroundColor="elevation-background" p="4" pt="2">
      <Text style={{ fontSize: 15 }}>
        Details page for <Text style={{ fontWeight: "bold" }}>{name}</Text>
      </Text>
    </Box>
  );
};

export default FlowerDetails;
