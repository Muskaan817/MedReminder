// src/screens/SplashScreen.js
import React, { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { MaterialIcons } from "@expo/vector-icons";

export const SplashScreen = () => {
  const navigation = useNavigation();

  // -----------------------------------------------------------------
  // Auto‑navigate to the landing screen after a short delay.
  // -----------------------------------------------------------------
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Landing");
    }, 1500);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      {/* MedReminder logo –‑ vector icon, no dimension text */}
      <MaterialIcons name="local-hospital" size={120} color="#7565D9" />
      <Text style={styles.title}>MedReminder</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F6FC",
    alignItems: "center",
    justifyContent: "center",
  },
  // No Image component now, so no extra dimensions text.
  title: { fontSize: 28, fontWeight: "600", color: "#7565D9", marginTop: 12 },
});