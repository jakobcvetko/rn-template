import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import React from "react";

import BottomNav from "./BottomNav";
import Box from "../Box";
import Text from "../text/Text";

import { TabParamList } from "@/types";

const meta = {
  title: "Navigation/BottomNav",
  component: Box,
  decorators: [],
};

export default meta;

const Tab = createBottomTabNavigator<TabParamList>();

const DiscoverScreen = () => {
  return (
    <Box>
      <Text variant="body-1-default">Discover</Text>
    </Box>
  );
};

const HangoutScreen = () => {
  return (
    <Box>
      <Text variant="body-1-default">Hangout</Text>
    </Box>
  );
};

const DeliveryScreen = () => {
  return (
    <Box>
      <Text variant="body-1-default">Delivery</Text>
    </Box>
  );
};

const RequestScreen = () => {
  return (
    <Box>
      <Text variant="body-1-default">Request</Text>
    </Box>
  );
};

const AccountScreen = () => {
  return (
    <Box>
      <Text variant="body-1-default">Account</Text>
    </Box>
  );
};

export const Footer = {
  render: () => {
    return (
      <NavigationContainer>
        <Tab.Navigator
          tabBar={(props) => <BottomNav {...props} />}
          screenOptions={{
            headerShown: false,
          }}
        >
          <Tab.Screen name="Discover" component={DiscoverScreen} />
          <Tab.Screen name="Hangout" component={HangoutScreen} />
          <Tab.Screen name="Delivery" component={DeliveryScreen} />
          <Tab.Screen name="Request" component={RequestScreen} />
          <Tab.Screen name="Account" component={AccountScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    );
  },
};
