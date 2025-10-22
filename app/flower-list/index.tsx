import { type NativeStackHeaderProps } from "@react-navigation/native-stack";
import { useNavigation } from "expo-router";
import { useEffect } from "react";

import Box from "@/components/Box";
import TopNav from "@/components/navigation/TopNav";
import { FlowersList } from "@/modules/flowers/components/FlowersList";

const FlowersListScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      header: (props: NativeStackHeaderProps) => <TopNav variant="center" {...props} title="FlowerList" />,
    });
  }, [navigation]);

  return (
    <Box flex={1} backgroundColor="elevation-background">
      <FlowersList />
    </Box>
  );
};

export default FlowersListScreen;
