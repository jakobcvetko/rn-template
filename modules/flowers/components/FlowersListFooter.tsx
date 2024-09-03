import { useRouter } from "expo-router";

import Box from "../../../components/Box";
import Button from "../../../components/buttons/Button";

export const FlowersListFooter = () => {
  const router = useRouter();

  const handleNavigateToCreateFlower = () => {
    router.push("/flower-list/create");
  };

  return (
    <Box paddingHorizontal="2" paddingVertical="4">
      <Button label="Add new Flower" onPress={handleNavigateToCreateFlower} />
    </Box>
  );
};
