import { type NativeStackHeaderProps } from "@react-navigation/native-stack";
import { useNavigation } from "expo-router";
import { useCallback, useEffect } from "react";
import { FlatList } from "react-native";

import Box from "../../components/Box";
import TopNav from "../../components/navigation/TopNav";
import Text from "../../components/text/Text";
import { type Flower, useFlowersList } from "../../data/flowers";
import { FlowerListItem } from "../../modules/flowers/components/FlowerListItem";
import { FlowersListFooter } from "../../modules/flowers/components/FlowersListFooter";

const FlowersListScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: "Home Screen",
      header: (props: NativeStackHeaderProps) => <TopNav variant="center" {...props} title="FlowerList" />,
    });
  }, [navigation]);

  const { data, isLoading, error } = useFlowersList();

  const flowerKeyExtractor = useCallback((item: Flower) => item.id?.toString(), []);

  if (isLoading) {
    return (
      <Box>
        <Text>Loading...</Text>
      </Box>
    );
  }

  if (error) {
    return (
      <Box>
        <Text>{`An error has occurred: ${error}`}</Text>
      </Box>
    );
  }

  return (
    <Box flex={1} backgroundColor="elevation-background">
      <FlatList
        data={data?.flowers}
        keyExtractor={flowerKeyExtractor}
        ItemSeparatorComponent={() => <Box borderBottomColor="elevation-outline-3" borderBottomWidth={1} />}
        renderItem={({ item }) => <FlowerListItem name={item.name} sightings={item.sightings} />}
        ListFooterComponent={FlowersListFooter}
      />
    </Box>
  );
};

export default FlowersListScreen;
