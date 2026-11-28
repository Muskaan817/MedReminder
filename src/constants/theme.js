// src/constants/theme.js
// Light and dark theme definitions using the Colors palette
import { Colors } from "./colors";

export const LightTheme = {
  dark: false,
  colors: {
    primary: Colors.primary,
    background: Colors.background,
    card: Colors.white,
    text: Colors.text,
    border: Colors.secondary,
    notification: Colors.success,
  },
  roundness: 8,
};

export const DarkTheme = {
  dark: true,
  colors: {
    primary: Colors.primary,
    background: "#1F1F2E",
    card: "#2A2A3F",
    text: Colors.white,
    border: "#3A3A5B",
    notification: Colors.success,
  },
  roundness: 8,
};
