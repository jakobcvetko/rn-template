import { ParamListBase } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useTheme } from "@shopify/restyle";
import ArrowLeftIcon from "assets/icons/ArrowLeftIcon";
import React, { ReactNode } from "react";
import { Dimensions } from "react-native";

import Box from "../Box";
import IconButton from "../buttons/IconButton";
import Text from "../text/Text";

import { Theme } from "@/utils/theme/restyleTheme";

const windowWidth = Dimensions.get("window").width;

export const CenterNavContent = ({
  routeName,
  navigation,
  actions,
}: {
  routeName: string;
  navigation: NativeStackNavigationProp<ParamListBase, string, undefined>;
  actions?: {
    icon: ReactNode;
    onPress: () => void;
  }[];
}) => {
  const theme = useTheme<Theme>();

  return (
    <Box
      flexDirection="row"
      alignItems="center"
      justifyContent="space-between"
      padding="1-5"
      backgroundColor="elevation-background"
    >
      <Box flexDirection="row" alignItems="center" width={windowWidth / 3} p="1">
        <IconButton
          variant="transparent"
          onPress={() => navigation.goBack()}
          icon={<ArrowLeftIcon color={theme.colors["interactive-icon-idle"]} />}
        />
      </Box>
      <Text variant="title-3-prominent-1" color="text-default-primary">
        {routeName}
      </Text>
      <Box
        flexDirection="row"
        alignItems="center"
        justifyContent="flex-end"
        width={windowWidth / 3}
      >
        {actions?.map((action) => (
          <IconButton variant="transparent" onPress={action.onPress} icon={action.icon} />
        ))}
      </Box>
    </Box>
  );
};

export const SideNavContent = ({
  routeName,
  navigation,
  actions,
}: {
  routeName: string;
  navigation: NativeStackNavigationProp<ParamListBase, string, undefined>;
  actions?: {
    icon: ReactNode;
    onPress: () => void;
  }[];
}) => {
  return (
    <Box
      flexDirection="row"
      alignItems="center"
      justifyContent="space-between"
      padding="1-5"
      backgroundColor="elevation-background"
    >
      <Box flexDirection="row" alignItems="center" gap="3">
        <Box flexDirection="row" alignItems="center" p="1">
          <IconButton
            variant="transparent"
            onPress={() => navigation.goBack()}
            icon={<ArrowLeftIcon />}
          />
        </Box>
        <Text variant="title-3-prominent-1" color="text-default-primary">
          {routeName}
        </Text>
      </Box>
      <Box flexDirection="row" alignItems="center">
        {actions?.map((action) => (
          <IconButton variant="transparent" onPress={action.onPress} icon={action.icon} />
        ))}
      </Box>
    </Box>
  );
};
