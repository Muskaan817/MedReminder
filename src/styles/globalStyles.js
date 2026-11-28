// src/styles/globalStyles.js
// Reusable global style definitions (spacing, typography, layout, card)
import { StyleSheet } from "react-native";
import { Colors } from "../constants/colors";

export const GlobalStyles = StyleSheet.create({
  // Layout helpers
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  // Spacing
  marginSmall: { margin: 4 },
  marginMedium: { margin: 8 },
  marginLarge: { margin: 16 },
  paddingSmall: { padding: 4 },
  paddingMedium: { padding: 8 },
  paddingLarge: { padding: 16 },
  // Typography
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: Colors.text,
  },
  subtitle: {
    fontSize: 18,
    color: Colors.secondaryText,
  },
  body: {
    fontSize: 14,
    color: Colors.text,
  },
  // Card base style
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    marginVertical: 8,
    // subtle shadow for iOS and elevation for Android
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
});
