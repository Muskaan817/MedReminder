// src/screens/LandingScreen.js
import React, { useEffect } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { GradientCard } from "../components";
import { MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const LandingScreen = () => {
  const navigation = useNavigation();

  // -----------------------------------------------------------------
  // Check whether onboarding has already been completed.
  // -----------------------------------------------------------------
  useEffect(() => {
    (async () => {
      const completed = await AsyncStorage.getItem("onboardingDone");
      if (completed === "true") {
        // Placeholder for future login screen.
        // navigation.replace("Login");
      }
    })();
  }, []);

  // -----------------------------------------------------------------
  // Navigate to the onboarding flow.
  // -----------------------------------------------------------------
  const handleStart = () => {
    navigation.navigate("Onboarding");
  };

  // -----------------------------------------------------------------
  // Settings placeholder – will be added later.
  // -----------------------------------------------------------------
  const handleSettings = () => {
    // navigation.navigate("Settings");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>MedReminder</Text>
          <TouchableOpacity onPress={handleSettings} style={styles.iconBtn}>
            <MaterialIcons name="settings" size={24} color="#7565D9" />
          </TouchableOpacity>
        </View>

        {/* Gradient welcome card */}
        <GradientCard
          title="Welcome to MedReminder"
          subtitle="Your smart medicine reminder companion"
        />

        {/* ---------- Centered illustration ---------- */}
        <View style={styles.middleSection}>
          <View style={styles.circle}>
            {/* Pill icon */}
            <MaterialCommunityIcons name="pill" size={64} color="#7565D9" />
            {/* Decorative hearts */}
            <MaterialIcons
              name="favorite"
              size={24}
              color="#7565D9"
              style={styles.decorativeTopLeft}
            />
            <MaterialIcons
              name="favorite"
              size={24}
              color="#7565D9"
              style={styles.decorativeBottomRight}
            />
          </View>
          <Text style={styles.illustrationTitle}>Your health, your routine</Text>
          <Text style={styles.illustrationSubtitle}>
            Never miss your medicines again.
          </Text>
        </View>

        {/* Get Started button */}
        <TouchableOpacity style={styles.cta} onPress={handleStart}>
          <Text style={styles.ctaText}>Get Started</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  // SafeAreaView – respects Android safe area
  safeArea: {
    flex: 1,
    backgroundColor: "#F7F6FC",
  },
  // ScrollView container – natural flow
  container: {
    flexGrow: 1,
    padding: 16,
    alignItems: "center",
  },
  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "600",
    color: "#7565D9",
  },
  iconBtn: {
    padding: 8,
  },
  // Middle section – takes remaining space and centers its content
  middleSection: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    marginVertical: 24,
  },
  // Lavender circular background (160 × 160)
  circle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "#E9E5FF",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  decorativeTopLeft: {
    position: "absolute",
    top: -10,
    left: -10,
  },
  decorativeBottomRight: {
    position: "absolute",
    bottom: -10,
    right: -10,
  },
  illustrationTitle: {
    marginTop: 16,
    fontSize: 20,
    fontWeight: "600",
    color: "#24243A",
    textAlign: "center",
  },
  illustrationSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "#24243A",
    textAlign: "center",
  },
  // Get Started button – stays at bottom with a small margin
  cta: {
    backgroundColor: "#7565D9",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 12,
    marginBottom: 24,
  },
  ctaText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});