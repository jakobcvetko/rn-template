import { createTheme } from "@shopify/restyle";

const palette = {
  purpleLight: "#8C6FF7",
  purplePrimary: "#5A31F4",
  purpleDark: "#3F22AB",

  greenLight: "#56DCBA",
  greenPrimary: "#0ECD9D",
  greenDark: "#0A906E",

  black: "#0B0B0B",
  white: "#F0F2F3",
  gray: "#D3D3D3",
};

const theme = createTheme({
  colors: {
    mainBackground: palette.white,
    cardPrimaryBackground: palette.purpleLight,
    buttonPrimaryBackground: palette.purplePrimary,
    buttonSecondaryBackground: palette.purpleDark,
    primaryText: palette.black,
    secondaryText: palette.white,
    buttonPrimary: palette.white,
    buttonDisabled: palette.gray,
  },
  borderRadii: {
    sm: 8,
    md: 16,
    lg: 24,
    xl: 40,
  },
  spacing: {
    sm: 8,
    md: 16,
    lg: 24,
    xl: 40,
  },
  textVariants: {
    header: {
      fontWeight: "bold",
      fontSize: 34,
    },
    body: {
      fontSize: 16,
      lineHeight: 24,
    },
    card: {
      fontSize: 18,
      lineHeight: 25,
      color: "secondaryText",
    },
    defaults: {},
  },
  cardVariants: {
    regular: {},
    elevated: {
      shadowColor: "cardPrimaryBackground",
      shadowOpacity: 0.2,
      shadowOffset: { width: 0, height: 5 },
      shadowRadius: 15,
      elevation: 5,
      borderRadius: "md",
    },
    defaults: {
      padding: "lg",
      backgroundColor: "cardPrimaryBackground",
    },
  },
  buttonVariants: {
    primary: {
      backgroundColor: "buttonPrimaryBackground",
      color: "buttonPrimary",
      colorDisabled: "buttonPrimary",
    },
    secondary: {
      backgroundColor: "buttonSecondaryBackground",
      color: "buttonPrimary",
      colorDisabled: "buttonPrimary",
    },
  },
});

export type Theme = typeof theme;
export default theme;
