// src/components/SectionHeader.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Colors } from "../constants/colors";

/**
 * Section header with optional action button.
 * Props:
 *   title: string – section title
 *   actionLabel?: string – label for the optional button
 *   onAction?: () => void – button handler
 */
export const SectionHeader = ({ title, actionLabel, onAction }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {actionLabel && onAction && (
        <TouchableOpacity onPress={onAction} style={styles.button}>
          <Text style={styles.action}>{actionLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 8,
    paddingHorizontal: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: Colors.text,
  },
  button: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  action: {
    fontSize: 14,
    color: Colors.primary,
  },
});
