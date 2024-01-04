import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { StackParamList } from "./types";
import LoginScreen from "@/modules/auth/screens/LoginScreen";
import HomeScreen from "@/modules/auth/screens/HomeScreen";
import RepositoryScreen from "@/modules/repo/screens/RepositoryScreen";

const Stack = createNativeStackNavigator<StackParamList>();

export const RootNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Repository" component={RepositoryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
