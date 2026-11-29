// src/screens/OnboardingScreen.js
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

const slides = [
  {
    key: "1",
    title: "Manage your medicines",
    description: "Add, edit and track all your prescriptions in one place.",
  },
  {
    key: "2",
    title: "Never miss a reminder",
    description: "Local push notifications keep you on schedule.",
  },
  {
    key: "3",
    title: "Track your daily medication",
    description: "View history and see your adherence over time.",
  },
];

export const OnboardingScreen = () => {
  const navigation = useNavigation();
  const [index, setIndex] = useState(0);

  const handleNext = async () => {
    if (index < slides.length - 1) {
      setIndex(index + 1);
    } else {
      await AsyncStorage.setItem("onboardingDone", "true");
      // After onboarding go to Landing (or Login placeholder)
      navigation.replace("Landing");
    }
  };

  const handleSkip = async () => {
    await AsyncStorage.setItem("onboardingDone", "true");
    navigation.replace("Landing");
  };

  const { title, description } = slides[index];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{description}</Text>
      </View>
      <View style={styles.footer}>
        <TouchableOpacity onPress={handleSkip} style={styles.skipBtn}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleNext} style={styles.nextBtn}>
          <Text style={styles.nextText}>{index === slides.length - 1 ? "Get Started" : "Next"}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F6FC", justifyContent: "space-between", padding: 24 },
  content: { flex: 1, justifyContent: "center" },
  title: { fontSize: 28, fontWeight: "600", color: "#7565D9", textAlign: "center", marginBottom: 12 },
  desc: { fontSize: 16, color: "#24243A", textAlign: "center" },
  footer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  skipBtn: { padding: 8 },
  skipText: { color: "#85859A", fontSize: 16 },
  nextBtn: { backgroundColor: "#7565D9", paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
  nextText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
