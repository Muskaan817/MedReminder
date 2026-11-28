// src/components/CustomCard.js
import React from "react";
import { View, StyleSheet } from "react-native";
import { Colors } from "../constants/colors";

/**
 * Reusable rounded card.
 * Props: children, style (optional).
 */
export const CustomCard = ({ children, style }) => {
  return <View style={[styles.card, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    // shadow for iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    // elevation for Android
    elevation: 2,
  },
});
