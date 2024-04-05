import { type NavigationProp, useNavigation } from "@react-navigation/native";

import Box from "@/components/Box";
import Button from "@/components/buttons/Button";
import type { StackParamList } from "@/navigation/types";

export const FlowersListFooter = () => {
  const navigation = useNavigation<NavigationProp<StackParamList>>();

  const handleNavigateToCreateFlower = () => {
    navigation.navigate("CreateFlower");
  };

  return (
    <Box paddingHorizontal="2" paddingVertical="4">
      <Button label="Add new Flower" onPress={handleNavigateToCreateFlower} />
    </Box>
  );
};
