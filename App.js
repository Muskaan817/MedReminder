// App.js – polished UI preview for Milestone 2
import React from "react";
import { SafeAreaView, ScrollView, Text } from "react-native";
import { Provider as PaperProvider } from "react-native-paper";
import { LightTheme } from "./src/constants/theme";
import { GlobalStyles } from "./src/styles/globalStyles";
import {
  CustomButton,
  CustomCard,
  SectionHeader,
  GradientCard,
} from "./src/components"; // barrel export

export default function App() {
  const theme = LightTheme; // swap to DarkTheme to test dark mode

  return (
    <PaperProvider theme={theme}>
      <SafeAreaView style={GlobalStyles.container}>
        <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
          {/* Premium gradient welcome card */}
          <GradientCard
            title="Welcome to MedReminder"
            subtitle="Your smart medicine reminder companion"
          />

          {/* Buttons section */}
          <SectionHeader
            title="Buttons"
            actionLabel="Info"
            onAction={() => {}}
          />
          <CustomCard>
            <CustomButton title="Primary" variant="primary" onPress={() => {}} />
            <CustomButton
              title="Secondary"
              variant="secondary"
              onPress={() => {}}
              style={{ marginTop: 8 }}
            />
          </CustomCard>

          {/* Cards demo */}
          <SectionHeader title="Cards" />
          <CustomCard>
            <Text style={GlobalStyles.title}>Morning Dose</Text>
            <Text style={GlobalStyles.body}>08:30 am – Aspirin 100 mg – 1 tablet</Text>
          </CustomCard>

          {/* Schedule demo */}
          <SectionHeader title="Schedule" actionLabel="Edit" onAction={() => {}} />
          <GradientCard
            title="Next dose: 12:00 pm"
            subtitle="Vitamin D – 1,000 IU"
          />
        </ScrollView>
      </SafeAreaView>
    </PaperProvider>
  );
}
