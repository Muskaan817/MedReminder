
import React, { useState, useEffect } from "react";

import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";

import DateTimePicker from "@react-native-community/datetimepicker";
import { MaterialIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";

import { Colors } from "../constants/colors";
import { useMedicines } from "../context/MedicineContext";

export const EditMedicineScreen = ({ navigation, route }) => {
  const { medicineId } = route.params;

  const { medicines, updateMedicine, deleteMedicine } = useMedicines();

  const med = medicines.find((m) => m.id === medicineId);

  const [name, setName] = useState(med?.name || "");
  const [dosage, setDosage] = useState(med?.dosage || "");
  const [type, setType] = useState(med?.type || "");
  const [frequency, setFrequency] = useState(med?.frequency || "");
  const [time, setTime] = useState(
    med ? new Date(`1970-01-01T${med.time}`) : new Date()
  );
  const [date, setDate] = useState(
    med ? new Date(med.date) : new Date()
  );
  const [notes, setNotes] = useState(med?.notes || "");
  const [imageUri, setImageUri] = useState(med?.imageUri || null);

  const [showTime, setShowTime] = useState(false);
  const [showDate, setShowDate] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!med) {
      Alert.alert("Error", "Medicine not found", [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]);
    }
  }, [med, navigation]);

  const formatTime = (value) =>
    value.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  // Open gallery and select medicine image
  const pickImage = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission required",
          "Please allow gallery access to select a medicine image."
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets?.length > 0) {
        setImageUri(result.assets[0].uri);
      }
    } catch (_) {
      Alert.alert("Error", "Unable to open image gallery.");
    }
  };

  // Validate form
  const validate = () => {
    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Medicine name is required";
    }

    if (!dosage.trim()) {
      nextErrors.dosage = "Dosage is required";
    }

    if (!type) {
      nextErrors.type = "Select medicine type";
    }

    if (!frequency) {
      nextErrors.frequency = "Select frequency";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  // Save updated medicine
  const handleSave = () => {
    if (!validate()) return;

    if (!med) return;

    updateMedicine(medicineId, {
      name: name.trim(),
      dosage: dosage.trim(),
      type,
      frequency,
      time: formatTime(time),
      date: date.toISOString().slice(0, 10),
      notes: notes.trim(),
      imageUri,
    });

    Alert.alert("Success", "Medicine updated successfully!", [
      {
        text: "OK",
        onPress: () => navigation.goBack(),
      },
    ]);
  };

  // Delete medicine with confirmation
  const handleDelete = () => {
    Alert.alert("Delete Medicine", "Are you sure you want to delete this medicine?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          deleteMedicine(medicineId);
          navigation.navigate("Dashboard");
        },
      },
    ]);
  };

  const renderInput = (
    label,
    value,
    setter,
    placeholder,
    error,
    extra = {}
  ) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={[styles.input, extra.multiline && styles.multilineInput]}
        value={value}
        onChangeText={setter}
        placeholder={placeholder}
        placeholderTextColor={Colors.secondaryText}
        {...extra}
      />

      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );

  const renderOptions = (label, options, selected, setter, error) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.options}>
        {options.map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.option,
              selected === option && styles.selectedOption,
            ]}
            onPress={() => setter(option)}
          >
            <Text
              style={[
                styles.optionText,
                selected === option && styles.selectedOptionText,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );

  if (!med) {
    return <SafeAreaView style={styles.safeArea} />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <MaterialIcons
                name="arrow-back"
                size={26}
                color={Colors.text}
              />
            </TouchableOpacity>

            <Text style={styles.heading}>Edit Medicine</Text>

            <View style={{ width: 26 }} />
          </View>

          {/* Medicine Image Picker */}
          <View style={styles.field}>
            <Text style={styles.label}>Medicine Image (Optional)</Text>

            {imageUri ? (
              <Image
                source={{ uri: imageUri }}
                style={styles.imagePreview}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.imagePlaceholder}>
                <MaterialIcons
                  name="medication"
                  size={38}
                  color={Colors.primary}
                />
                <Text style={styles.placeholderText}>
                  No image selected
                </Text>
              </View>
            )}

            <TouchableOpacity
              style={styles.imageButton}
              onPress={pickImage}
            >
              <MaterialIcons
                name="photo-library"
                size={21}
                color={Colors.primary}
              />

              <Text style={styles.imageButtonText}>
                {imageUri ? "Replace Image" : "Choose Image"}
              </Text>
            </TouchableOpacity>

            {imageUri && (
              <TouchableOpacity
                style={styles.removeImageButton}
                onPress={() => setImageUri(null)}
              >
                <MaterialIcons
                  name="delete-outline"
                  size={19}
                  color="#D93025"
                />
                <Text style={styles.removeImageText}>Remove Image</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Medicine Details */}
          {renderInput(
            "Medicine Name *",
            name,
            setName,
            "e.g. Paracetamol",
            errors.name
          )}

          {renderInput(
            "Dosage *",
            dosage,
            setDosage,
            "e.g. 1 tablet, 5 ml",
            errors.dosage
          )}

          {renderOptions(
            "Medicine Type *",
            ["Tablet", "Capsule", "Syrup", "Other"],
            type,
            setType,
            errors.type
          )}

          {renderOptions(
            "Frequency *",
            ["Once daily", "Twice daily", "Three times daily"],
            frequency,
            setFrequency,
            errors.frequency
          )}

          {/* Reminder Time */}
          <View style={styles.field}>
            <Text style={styles.label}>Reminder Time *</Text>

            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => setShowTime(true)}
            >
              <MaterialIcons
                name="access-time"
                size={21}
                color={Colors.primary}
              />
              <Text style={styles.pickerText}>{formatTime(time)}</Text>
            </TouchableOpacity>

            {showTime && (
              <DateTimePicker
                value={time}
                mode="time"
                display="default"
                onChange={(event, selected) => {
                  setShowTime(false);
                  if (selected) setTime(selected);
                }}
              />
            )}
          </View>

          {/* Start Date */}
          <View style={styles.field}>
            <Text style={styles.label}>Start Date *</Text>

            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => setShowDate(true)}
            >
              <MaterialIcons
                name="calendar-today"
                size={21}
                color={Colors.primary}
              />
              <Text style={styles.pickerText}>
                {date.toLocaleDateString()}
              </Text>
            </TouchableOpacity>

            {showDate && (
              <DateTimePicker
                value={date}
                mode="date"
                display="default"
                onChange={(event, selected) => {
                  setShowDate(false);
                  if (selected) setDate(selected);
                }}
              />
            )}
          </View>

          {/* Notes */}
          {renderInput(
            "Notes (Optional)",
            notes,
            setNotes,
            "Add any additional notes",
            null,
            {
              multiline: true,
              numberOfLines: 3,
              textAlignVertical: "top",
            }
          )}

          {/* Save Button */}
          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
          >
            <MaterialIcons
              name="check"
              size={22}
              color={Colors.white}
            />
            <Text style={styles.saveText}>Save Changes</Text>
          </TouchableOpacity>

          {/* Delete Button */}
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={handleDelete}
          >
            <MaterialIcons
              name="delete"
              size={22}
              color={Colors.white}
            />
            <Text style={styles.deleteText}>Delete Medicine</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 28,
  },

  heading: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.text,
  },

  field: {
    marginBottom: 20,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.text,
    marginBottom: 9,
  },

  input: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.secondary,
    borderRadius: 13,
    padding: 15,
    fontSize: 15,
    color: Colors.text,
  },

  multilineInput: {
    minHeight: 85,
  },

  options: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  option: {
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.secondary,
    backgroundColor: Colors.white,
  },

  selectedOption: {
    backgroundColor: Colors.secondary,
    borderColor: Colors.primary,
  },

  optionText: {
    color: Colors.text,
    fontSize: 13,
  },

  selectedOptionText: {
    color: Colors.primary,
    fontWeight: "700",
  },

  pickerButton: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.secondary,
    borderRadius: 13,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  pickerText: {
    color: Colors.text,
    fontSize: 15,
  },

  imagePreview: {
    width: 120,
    height: 120,
    borderRadius: 15,
    marginBottom: 12,
    backgroundColor: Colors.secondary,
  },

  imagePlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 15,
    backgroundColor: Colors.secondary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  placeholderText: {
    color: Colors.secondaryText,
    fontSize: 11,
    marginTop: 5,
  },

  imageButton: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.secondary,
    borderRadius: 13,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },

  imageButtonText: {
    color: Colors.primary,
    fontWeight: "600",
    fontSize: 14,
  },

  removeImageButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 10,
  },

  removeImageText: {
    color: "#D93025",
    fontSize: 13,
    fontWeight: "600",
  },

  error: {
    color: "#D93025",
    fontSize: 12,
    marginTop: 5,
  },

  saveButton: {
    backgroundColor: Colors.primary,
    padding: 17,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 10,
  },

  saveText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "700",
  },

  deleteButton: {
    backgroundColor: "#D93025",
    padding: 17,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 10,
  },

  deleteText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
