import { createBox } from "@shopify/restyle";
import { Pressable as RNPressable, type PressableProps } from "react-native";

import { type Theme } from "../utils/theme/restyleTheme";

const Pressable = createBox<Theme, PressableProps>(RNPressable);

export default Pressable;
