import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors } from "../constants/colors";
import { useMedicines } from "../context/MedicineContext";

export const DashboardScreen = ({ navigation }) => {
  const { medicines, deleteMedicine } = useMedicines();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning!</Text>
            <Text style={styles.welcome}>Welcome to MedReminder</Text>
          </View>
          <TouchableOpacity accessibilityLabel="Settings">
            <MaterialIcons name="settings" size={27} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.summaryCard}>
          <View>
            <Text style={styles.summaryTitle}>Today&#39;s Medicines</Text>
            <Text style={styles.summarySubtitle}>Stay on track today</Text>
          </View>
          <Text style={styles.count}>{medicines.length}</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Reminders</Text>
          <Text style={styles.today}>Today</Text>
        </View>

        {medicines.map((medicine) => (
          <View style={styles.reminderCard} key={medicine.id}>
            {medicine.imageUri ? (
              <Image
                source={{ uri: medicine.imageUri }}
                style={styles.medicineImage}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.medicinePlaceholder}>
                <MaterialIcons
                  name="medication"
                  size={30}
                  color={Colors.primary}
                />
              </View>
            )}
            <View style={styles.medicineInfo}>
              <Text style={styles.medicineName}>{medicine.name}</Text>
              <Text style={styles.medicineDose}>{medicine.dosage}</Text>
            </View>
            <View style={styles.timeContainer}>
              <Text style={styles.time}>
                {medicine.time ? medicine.time : "Time not set"}
              </Text>
              <View style={styles.iconRow}>
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate("EditMedicine", {
                      medicineId: medicine.id,
                    })
                  }
                  style={styles.iconButton}
                >
                  <MaterialIcons name="edit" size={20} color={Colors.primary} />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() =>
                    Alert.alert("Delete", "Delete this medicine?", [
                      { text: "Cancel", style: "cancel" },
                      {
                        text: "Delete",
                        style: "destructive",
                        onPress: () => deleteMedicine(medicine.id),
                      },
                    ])
                  }
                  style={styles.iconButton}
                >
                  <MaterialIcons name="delete" size={20} color={Colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate("AddMedicine")}
        >
          <MaterialIcons name="add" size={23} color={Colors.white} />
          <Text style={styles.addButtonText}>Add Medicine</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 20, paddingTop: 24, paddingBottom: 40 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },
  greeting: { fontSize: 23, fontWeight: "700", color: Colors.text },
  welcome: { fontSize: 14, color: Colors.secondaryText, marginTop: 5 },
  summaryCard: {
    backgroundColor: Colors.primary,
    borderRadius: 20,
    padding: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  summaryTitle: { color: Colors.white, fontSize: 18, fontWeight: "600" },
  summarySubtitle: { color: Colors.secondary, fontSize: 13, marginTop: 7 },
  count: { color: Colors.white, fontSize: 42, fontWeight: "700" },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 19, fontWeight: "700", color: Colors.text },
  today: { color: Colors.primary, fontWeight: "600" },
  reminderCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 13,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.secondary,
  },
  medicineInfo: { flex: 1, marginLeft: 13 },
  medicineName: { fontSize: 16, fontWeight: "600", color: Colors.text },
  medicineDose: { fontSize: 13, color: Colors.secondaryText, marginTop: 4 },
  time: { fontSize: 13, fontWeight: "600", color: Colors.primary },
  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconRow: { flexDirection: "row", alignItems: "center" },
  iconButton: { marginLeft: 8 },
  addButton: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    padding: 16,
    marginTop: 17,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
  medicineImage: {
    width: 65,
    height: 65,
    borderRadius: 12,
  },
  medicinePlaceholder: {
    width: 65,
    height: 65,
    borderRadius: 12,
    backgroundColor: Colors.secondary,
    justifyContent: "center",
    alignItems: "center",
  },
});