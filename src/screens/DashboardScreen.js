import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors } from "../constants/colors";

export const DashboardScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning!</Text>
            <Text style={styles.welcome}>Welcome to MedReminder</Text>
          </View>
          <TouchableOpacity accessibilityLabel="Settings">
            <MaterialIcons
              name="settings"
              size={27}
              color={Colors.primary}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.summaryCard}>
          <View>
            <Text style={styles.summaryTitle}>Today's Medicines</Text>
            <Text style={styles.summarySubtitle}>Stay on track today</Text>
          </View>
          <Text style={styles.count}>3</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Reminders</Text>
          <Text style={styles.today}>Today</Text>
        </View>

        <View style={styles.reminderCard}>
          <View style={styles.medicineIcon}>
            <MaterialIcons name="medication" size={25} color={Colors.primary} />
          </View>
          <View style={styles.medicineInfo}>
            <Text style={styles.medicineName}>Aspirin</Text>
            <Text style={styles.medicineDose}>1 tablet</Text>
          </View>
          <Text style={styles.time}>08:00 AM</Text>
        </View>

        <View style={styles.reminderCard}>
          <View style={styles.medicineIcon}>
            <MaterialIcons name="medication" size={25} color={Colors.primary} />
          </View>
          <View style={styles.medicineInfo}>
            <Text style={styles.medicineName}>Metformin</Text>
            <Text style={styles.medicineDose}>1 tablet</Text>
          </View>
          <Text style={styles.time}>12:00 PM</Text>
        </View>

        <TouchableOpacity style={styles.addButton}>
          <MaterialIcons name="add" size={23} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Add Medicine</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F6FC",
  },
  content: {
    padding: 20,
    paddingTop: 24,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },
  greeting: {
    fontSize: 23,
    fontWeight: "700",
    color: "#24243A",
  },
  welcome: {
    fontSize: 14,
    color: "#77748A",
    marginTop: 5,
  },
  summaryCard: {
    backgroundColor: "#7565D9",
    borderRadius: 20,
    padding: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  summaryTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
  summarySubtitle: {
    color: "#E9E5FF",
    fontSize: 13,
    marginTop: 7,
  },
  count: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "700",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#24243A",
  },
  today: {
    color: "#7565D9",
    fontWeight: "600",
  },
  reminderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 13,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E9E5FF",
  },
  medicineIcon: {
    height: 46,
    width: 46,
    borderRadius: 14,
    backgroundColor: "#E9E5FF",
    alignItems: "center",
    justifyContent: "center",
  },
  medicineInfo: {
    flex: 1,
    marginLeft: 13,
  },
  medicineName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#24243A",
  },
  medicineDose: {
    fontSize: 13,
    color: "#77748A",
    marginTop: 4,
  },
  time: {
    fontSize: 13,
    fontWeight: "600",
    color: "#7565D9",
  },
  addButton: {
    backgroundColor: "#7565D9",
    borderRadius: 14,
    padding: 16,
    marginTop: 17,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
});
