// src/screens/auth/SignupScreen.js
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CustomButton } from "../../components/CustomButton";
import { Colors } from "../../constants/colors";
import { MaterialIcons } from "@expo/vector-icons";

export const SignupScreen = () => {
  const navigation = useNavigation();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!fullName) newErrors.fullName = "Full name is required";
    if (!email) newErrors.email = "Email is required";
    else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email))
      newErrors.email = "Invalid email format";
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6) newErrors.password = "Min 6 chars";
    if (password !== confirmPwd) newErrors.confirmPwd = "Passwords do not match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

const handleSignup = async () => {
  if (!validate()) return;
  try {
    await AsyncStorage.setItem("userLoggedIn", "true");
    navigation.replace("Dashboard");
  } catch (e) {
    console.warn("Signup navigation error:", e);
  }
};

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.container}
      >
        <View style={styles.header}>
          <MaterialIcons name="local-hospital" size={80} color={Colors.primary} />
          <Text style={styles.title}>Create an account</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Full name"
            placeholderTextColor={Colors.secondaryText}
            value={fullName}
            onChangeText={setFullName}
          />
          {errors.fullName && <Text style={styles.error}>{errors.fullName}</Text>}

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor={Colors.secondaryText}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          {errors.email && <Text style={styles.error}>{errors.email}</Text>}

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.inputPassword}
              placeholder="Password"
              placeholderTextColor={Colors.secondaryText}
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <MaterialIcons
                name={showPassword ? "visibility" : "visibility-off"}
                size={24}
                color={Colors.secondaryText}
              />
            </TouchableOpacity>
          </View>
          {errors.password && <Text style={styles.error}>{errors.password}</Text>}

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.inputPassword}
              placeholder="Confirm password"
              placeholderTextColor={Colors.secondaryText}
              secureTextEntry={!showPassword}
              value={confirmPwd}
              onChangeText={setConfirmPwd}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <MaterialIcons
                name={showPassword ? "visibility" : "visibility-off"}
                size={24}
                color={Colors.secondaryText}
              />
            </TouchableOpacity>
          </View>
          {errors.confirmPwd && <Text style={styles.error}>{errors.confirmPwd}</Text>}

          <CustomButton
            title="Create Account"
            onPress={handleSignup}
            variant="primary"
            style={styles.signupBtn}
          />

          <View style={styles.switchRow}>
            <Text style={styles.switchText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
              <Text style={styles.switchLink}>Log in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  container: { flex: 1, padding: 24, justifyContent: "center" },
  header: { alignItems: "center", marginBottom: 24 },
  title: { fontSize: 24, fontWeight: "600", color: Colors.primary, marginTop: 12 },
  form: { width: "100%" },
  input: {
    borderWidth: 1,
    borderColor: Colors.secondary,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    color: Colors.text,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.secondary,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  inputPassword: { flex: 1, paddingVertical: 12, color: Colors.text },
  error: { color: "#E53935", marginBottom: 8 },
  signupBtn: { marginVertical: 12 },
  switchRow: { flexDirection: "row", justifyContent: "center", marginTop: 12 },
  switchText: { color: Colors.text },
  switchLink: { color: Colors.primary, fontWeight: "600" },
});