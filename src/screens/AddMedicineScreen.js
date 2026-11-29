import React, { useState } from "react";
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
  Button,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors } from "../constants/colors";
import { useMedicines } from "../context/MedicineContext";

export const AddMedicineScreen = ({ navigation }) => {
  const { addMedicine } = useMedicines();

  const [name, setName] = useState("");
  const [dosage, setDosage] = useState("");
  const [type, setType] = useState("");
  const [frequency, setFrequency] = useState("");
  const [time, setTime] = useState(new Date());
  const [date, setDate] = useState(new Date());
  const [notes, setNotes] = useState("");
  const [imageUri, setImageUri] = useState(null);
  const [showTime, setShowTime] = useState(false);
  const [showDate, setShowDate] = useState(false);
  const [errors, setErrors] = useState({});

  const formatTime = (value) =>
    value.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  const validate = () => {
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = "Medicine name is required";
    if (!dosage.trim()) nextErrors.dosage = "Dosage is required";
    if (!type) nextErrors.type = "Select medicine type";
    if (!frequency) nextErrors.frequency = "Select frequency";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission required",
        "We need permission to access your photo library."
      );
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const removeImage = () => setImageUri(null);

  const handleSave = () => {
    if (!validate()) return;
    addMedicine({
      name: name.trim(),
      dosage: dosage.trim(),
      type,
      frequency,
      time: formatTime(time),
      date: date.toISOString().slice(0, 10),
      notes: notes.trim(),
      imageUri,
    });
    Alert.alert("Success", "Medicine added successfully!", [
      {
        text: "OK",
        onPress: () => navigation.goBack(),
      },
    ]);
  };

  const renderInput = (label, value, setter, placeholder, error, extra = {}) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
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

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <MaterialIcons name="arrow-back" size={26} color={Colors.text} />
            </TouchableOpacity>
            <Text style={styles.heading}>Add Medicine</Text>
            <View style={{ width: 26 }} />
          </View>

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

          <View style={styles.field}>
            <Text style={styles.label}>Reminder Time *</Text>
            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => setShowTime(true)}
            >
              <MaterialIcons name="access-time" size={21} color={Colors.primary} />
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

          <View style={styles.field}>
            <Text style={styles.label}>Start Date *</Text>
            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => setShowDate(true)}
            >
              <MaterialIcons name="calendar-today" size={21} color={Colors.primary} />
              <Text style={styles.pickerText}>{date.toLocaleDateString()}</Text>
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

          {renderInput(
            "Notes (Optional)",
            notes,
            setNotes,
            "Add any additional notes",
            null,
            { multiline: true, numberOfLines: 3 }
          )}

          {/* Image Picker Section */}
          <Button title="Select Image" onPress={pickImage} color={Colors.lavender} />
          {imageUri && (
            <View style={styles.imageWrapper}>
              <Image source={{ uri: imageUri }} style={styles.image} />
              <TouchableOpacity onPress={removeImage} style={styles.removeBtn}>
                <Text style={styles.removeBtnText}>✕</Text>
              </TouchableOpacity>
            </View>
          )}

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <MaterialIcons name="check" size={22} color={Colors.white} />
            <Text style={styles.saveText}>Save Medicine</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 20, paddingBottom: 40 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 28,
  },
  heading: { fontSize: 22, fontWeight: "700", color: Colors.text },
  field: { marginBottom: 20 },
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
  options: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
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
  optionText: { color: Colors.text, fontSize: 13 },
  selectedOptionText: { color: Colors.primary, fontWeight: "700" },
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
  pickerText: { color: Colors.text, fontSize: 15 },
  error: { color: "#D93025", fontSize: 12, marginTop: 5 },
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
  saveText: { color: Colors.white, fontSize: 16, fontWeight: "700" },
  imageWrapper: {
    position: "relative",
    alignSelf: "center",
    marginVertical: 12,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 12,
  },
  removeBtn: {
    position: "absolute",
    top: -8,
    right: -8,
    backgroundColor: Colors.red,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  removeBtnText: { color: "#fff", fontWeight: "bold" },
});
