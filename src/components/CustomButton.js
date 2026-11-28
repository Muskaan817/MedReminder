// src/components/CustomButton.js
import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { Colors } from "../constants/colors";

/**
 * Reusable button component.
 * Props:
 *  - title: button label
 *  - onPress: handler
 *  - variant: "primary" | "secondary"
 *  - disabled: boolean
 */
export const CustomButton = ({ title, onPress, variant = "primary", disabled = false, style }) => {
  const isPrimary = variant === "primary";
  const backgroundColor = disabled
    ? Colors.secondary
   : isPrimary
    ? Colors.primary
    : Colors.secondary;
  const textColor = disabled ? "#AAA" : (isPrimary ? Colors.white : Colors.primary);

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor }, style, disabled && styles.disabled]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled}
    >
      <Text style={[styles.text, { color: textColor }]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
  },
  disabled: {
    opacity: 0.6,
  },
});
