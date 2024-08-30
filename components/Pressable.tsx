import { createBox } from "@shopify/restyle";
import { Pressable as RNPressable, PressableProps } from "react-native";

import { Theme } from "../utils/theme/restyleTheme";

const Pressable = createBox<Theme, PressableProps>(RNPressable);

export default Pressable;
