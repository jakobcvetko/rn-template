import { useRouter } from "expo-router";
import { TouchableOpacity } from "react-native";

import Box from "../../../components/Box";
import Text from "../../../components/text/Text";

type FlowerListItemProps = {
  name: string;
  sightings: number;
};

export const FlowerListItem = ({ name, sightings }: FlowerListItemProps) => {
  const router = useRouter();

  const handleNavigateToDetailsFlower = () => {
    router.push(`/flower-list/${name}`);
  };

  return (
    <TouchableOpacity onPress={handleNavigateToDetailsFlower}>
      <Box paddingHorizontal="2" paddingVertical="4" flexDirection="row" gap="2" alignItems="center">
        <Text variant="body-3-prominent-2" textTransform="capitalize">
          {name}
        </Text>
        <Text variant="body-4-default-italic">•</Text>
        <Text variant="body-4-default-italic">Sightings: {sightings}</Text>
      </Box>
    </TouchableOpacity>
  );
};
