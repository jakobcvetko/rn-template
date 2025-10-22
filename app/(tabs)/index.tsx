import { type NativeStackHeaderProps } from "@react-navigation/native-stack";
import { useNavigation } from "expo-router";
import { useEffect } from "react";
import { Text } from "react-native";

import Box from "../../components/Box";
import TopNav from "../../components/navigation/TopNav";

const AccountPage = () => {
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      header: (props: NativeStackHeaderProps) => <TopNav variant="side" {...props} title="Account" />,
    });
  }, [navigation]);

  return (
    <Box flex={1} backgroundColor="elevation-background" p="4" pt="2">
      <Text style={{ fontSize: 15 }}>Account page</Text>
    </Box>
  );
};

export default AccountPage;
