import { useTheme } from "@shopify/restyle";
import { Tabs } from "expo-router";
import React from "react";

import { TabBarIcon } from "../../components/navigation/TabBarIcon";
import { type Theme } from "../../utils/theme/restyleTheme";

export default function TabLayout() {
  const theme = useTheme<Theme>();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors["interactive-primary-idle"],
        tabBarInactiveTintColor: theme.colors["interactive-icon-idle"],
        tabBarStyle: {
          backgroundColor: theme.colors["elevation-background"],
          height: 60,
          paddingBottom: 0,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Account",
          tabBarIcon: ({ focused, color }) => <TabBarIcon name={focused ? "home" : "home-outline"} color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ focused, color }) => <TabBarIcon name={focused ? "cog" : "cog-outline"} color={color} />,
        }}
      />
    </Tabs>
  );
}
