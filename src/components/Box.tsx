import { createBox } from "@shopify/restyle";
import { BlurView, BlurViewProps } from "expo-blur";
import Animated from "react-native-reanimated";

import { Theme } from "@/utils/theme/restyleTheme";

const Box = createBox<Theme>();

export const AnimatedBox = Animated.createAnimatedComponent(Box);

export const BlurredBox = createBox<Theme, BlurViewProps>(BlurView);

export default Box;
