import { Platform } from "react-native";

export const GameColors = {
  electricCyan: "#00F0FF",
  neonPink: "#FF0080",
  acidYellow: "#F0FF00",
  vibrantOrange: "#FF6600",
  laserPurple: "#9D00FF",
};

export const CIRCLE_COLORS = [
  GameColors.electricCyan,
  GameColors.neonPink,
  GameColors.acidYellow,
  GameColors.vibrantOrange,
  GameColors.laserPurple,
];

export const Colors = {
  light: {
    text: "#FFFFFF",
    buttonText: "#0A0A0F",
    tabIconDefault: "#8A8A9E",
    tabIconSelected: "#00F0FF",
    link: "#00F0FF",
    backgroundRoot: "#0A0A0F",
    backgroundDefault: "#1A1A24",
    backgroundSecondary: "#252530",
    backgroundTertiary: "#30303C",
    success: "#00FF88",
    danger: "#FF3366",
    textSecondary: "#8A8A9E",
  },
  dark: {
    text: "#FFFFFF",
    buttonText: "#0A0A0F",
    tabIconDefault: "#8A8A9E",
    tabIconSelected: "#00F0FF",
    link: "#00F0FF",
    backgroundRoot: "#0A0A0F",
    backgroundDefault: "#1A1A24",
    backgroundSecondary: "#252530",
    backgroundTertiary: "#30303C",
    success: "#00FF88",
    danger: "#FF3366",
    textSecondary: "#8A8A9E",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 56,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 18,
  lg: 24,
  xl: 30,
  "2xl": 40,
  "3xl": 50,
  full: 9999,
};

export const Typography = {
  display: {
    fontSize: 48,
    lineHeight: 56,
    fontWeight: "700" as const,
    fontFamily: "Montserrat_700Bold",
  },
  h1: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "700" as const,
    fontFamily: "Montserrat_700Bold",
  },
  h2: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "700" as const,
    fontFamily: "Montserrat_700Bold",
  },
  h3: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "600" as const,
    fontFamily: "Montserrat_600SemiBold",
  },
  h4: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600" as const,
    fontFamily: "Montserrat_600SemiBold",
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "600" as const,
    fontFamily: "Montserrat_600SemiBold",
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "500" as const,
    fontFamily: "Montserrat_500Medium",
  },
  link: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "600" as const,
    fontFamily: "Montserrat_600SemiBold",
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "Montserrat_400Regular",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "Montserrat_400Regular",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "Montserrat_400Regular, system-ui, -apple-system, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "Montserrat_400Regular, sans-serif",
    mono: "monospace",
  },
});
