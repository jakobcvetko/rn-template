import React, { useCallback } from "react";
import {
  Pressable,
  PressableProps,
  PressableStateCallbackType,
  StyleProp,
  ViewStyle,
} from "react-native";
import { BoxProps, VariantProps, createBox, useTheme } from "@shopify/restyle";

import Text from "../Text";
import { Theme } from "@/utils/theme";

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
  isLoading?: boolean;
  isDisabled?: boolean;
}

const BasePressable = createBox<Theme, PressableProps>(Pressable);

interface PressableOpacityProps extends PressableProps {
  disabledOpacity?: number;
  activeOpacity?: number;
  opacity?: number;
}

type PressableBoxProps = PressableOpacityProps & BoxProps<Theme>;
type StyleType = (state: PressableStateCallbackType) => StyleProp<ViewStyle>;

const PressableOpacity = ({
  style,
  disabled = false,
  disabledOpacity = 0.7,
  activeOpacity = 0.8,
  opacity = 1,
  ...passThroughProps
}: PressableBoxProps): React.ReactElement => {
  const getOpacity = useCallback(
    (pressed: boolean) => {
      if (disabled) return disabledOpacity;
      if (pressed) return activeOpacity;
      return opacity;
    },
    [activeOpacity, disabled, disabledOpacity, opacity]
  );
  const dynamicStyle = useCallback<StyleType>(
    ({ pressed }) => [style as ViewStyle, { opacity: getOpacity(pressed) }],
    [getOpacity, style]
  );

  return (
    <BasePressable
      style={dynamicStyle}
      disabled={disabled}
      padding="md"
      borderRadius="md"
      {...passThroughProps}
    />
  );
};

const Button = ({
  variant = "primary",
  label,
  isDisabled,
  ...rest
}: ButtonProps) => {
  const theme = useTheme<Theme>();

  if (!theme || theme.buttonVariants[variant] === undefined) {
    return null; // TODO: fix default variant type selection
  }
  const { backgroundColor, color, colorDisabled } = theme.buttonVariants[
    variant
  ] as any; // TODO: fix type

  return (
    <PressableOpacity
      disabled={isDisabled}
      backgroundColor={backgroundColor}
      {...rest}
    >
      <Text variant="body" color={isDisabled ? colorDisabled : color}>
        {label}
      </Text>
    </PressableOpacity>
  );
};

export default Button;
