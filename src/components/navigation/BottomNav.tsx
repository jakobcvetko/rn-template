import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useTheme } from "@shopify/restyle";
import InfoIcon from "assets/icons/InfoIcon";
import React, { ReactNode } from "react";

import Box from "../Box";
import Pressable from "../Pressable";
import Text from "../text/Text";

import { TabParamList } from "@/types";
import { Theme, ThemeColor } from "@/utils/theme/restyleTheme";

const BottomNav = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  const theme = useTheme<Theme>();

  const getIcon = ({ isFocused, name }: { name: keyof TabParamList; isFocused: boolean }) => {
    const getIconColor = (): ThemeColor => {
      if (isFocused) return "interactive-primary-idle";
      return "interactive-icon-idle";
    };

    const iconColor = getIconColor();

    const icons: Partial<Record<keyof TabParamList, ReactNode>> = {
      Discover: <InfoIcon color={theme.colors[iconColor]} />,
      Hangout: <InfoIcon color={theme.colors[iconColor]} />,
      Delivery: <InfoIcon color={theme.colors[iconColor]} />,
      Request: <InfoIcon color={theme.colors[iconColor]} />,
      Account: <InfoIcon color={theme.colors[iconColor]} />,
    };

    return icons[name];
  };

  return (
    <Box flexDirection="row" backgroundColor="elevation-background">
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const icon = getIcon({
          isFocused,
          name: route.name as keyof TabParamList,
        });

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            flex={1}
            alignItems="center"
            justifyContent="center"
            paddingHorizontal="2"
            paddingVertical="1"
            gap="1"
          >
            <Box
              width={24}
              height={24}
              alignItems="center"
              justifyContent="center"
              backgroundColor={isFocused ? "elevation-surface-1" : "transparent"}
              borderRadius="xs"
              px="8"
              py="4"
            >
              {icon}
            </Box>
            <Text
              variant="label-3-prominent-1"
              style={{
                color: isFocused
                  ? theme.colors["interactive-icon-idle-2"]
                  : theme.colors["text-default-tertiary"],
              }}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </Box>
  );
};

export default BottomNav;
