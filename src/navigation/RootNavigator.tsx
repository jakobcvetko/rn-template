import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useTheme } from "@shopify/restyle";
import React from "react";

import { StackParamList } from "./types";

import TopNav from "@/components/navigation/TopNav";
import HomeScreen from "@/modules/auth/screens/HomeScreen";
import LoginScreen from "@/modules/auth/screens/LoginScreen";
import { CreateFlowerScreen, FlowersListScreen } from "@/modules/flowers/screens";
import RepositoryScreen from "@/modules/repo/screens/RepositoryScreen";
import { Theme } from "@/utils/theme/restyleTheme";

const Stack = createNativeStackNavigator<StackParamList>();

export const RootNavigator = () => {
  const theme = useTheme<Theme>();
  return (
    <NavigationContainer
      theme={{
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: theme.colors["elevation-background"],
        },
      }}
    >
      <Stack.Navigator>
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            header: (props) => <TopNav variant="center" {...props} />,
          }}
        />
        <Stack.Screen
          name="Repository"
          component={RepositoryScreen}
          options={{
            header: (props) => <TopNav variant="side" {...props} />,
          }}
        />
        <Stack.Screen
          name="FlowersList"
          component={FlowersListScreen}
          options={{
            header: (props) => <TopNav variant="side" {...props} />,
          }}
        />
        <Stack.Screen
          name="CreateFlower"
          component={CreateFlowerScreen}
          options={{
            presentation: "modal",
            header: (props) => <TopNav variant="side" {...props} />,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
