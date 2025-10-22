import { type NativeStackHeaderProps } from "@react-navigation/native-stack";
import { useNavigation } from "expo-router";
import { useEffect } from "react";
import { Text } from "react-native";

import Box from "../../components/Box";
import TopNav from "../../components/navigation/TopNav";

const SettingsPage = () => {
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      header: (props: NativeStackHeaderProps) => <TopNav variant="side" {...props} title="Settings" />,
    });
  }, [navigation]);

  return (
    <Box flex={1} backgroundColor="elevation-background" p="4" pt="2">
      <Text style={{ fontSize: 15 }}>Settings page</Text>
    </Box>
  );
};

export default SettingsPage;
