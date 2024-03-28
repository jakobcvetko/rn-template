import theme from "./restyleTheme";

export type Theme = typeof theme;
export type ThemeColor = keyof Theme["colors"];
