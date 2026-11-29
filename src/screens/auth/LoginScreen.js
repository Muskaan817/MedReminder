// src/screens/auth/LoginScreen.js
import React, { useState, useEffect } from "react";
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CustomButton } from "../../components/CustomButton";
import { Colors } from "../../constants/colors";
import { MaterialIcons } from "@expo/vector-icons";

export const LoginScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});

  // Load remembered email on mount
  useEffect(() => {
    const loadRemembered = async () => {
      try {
        const saved = await AsyncStorage.getItem("rememberedEmail");
        if (saved) {
          setEmail(saved);
          setRememberMe(true);
        }
      } catch (e) {
        console.warn("Failed to load remembered email", e);
      }
    };
    loadRemembered();
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!email) newErrors.email = "Email is required";
    else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) newErrors.email = "Invalid email format";
    if (!password) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    try {
      // Remember me handling
      if (rememberMe) {
        await AsyncStorage.setItem("rememberedEmail", email);
      } else {
        await AsyncStorage.removeItem("rememberedEmail");
      }
      await AsyncStorage.setItem("userLoggedIn", "true");
      navigation.replace("Dashboard");
    } catch (e) {
      console.warn("Login navigation error:", e);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.container}>
        <View style={styles.header}>
          <MaterialIcons name="local-hospital" size={80} color={Colors.primary} />
          <Text style={styles.title}>Welcome back</Text>
        </View>
        <View style={styles.form}>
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
              <MaterialIcons name={showPassword ? "visibility" : "visibility-off"} size={24} color={Colors.secondaryText} />
            </TouchableOpacity>
          </View>
          {errors.password && <Text style={styles.error}>{errors.password}</Text>}
          <View style={styles.rememberRow}>
            <TouchableOpacity
              style={[styles.checkboxPlaceholder, rememberMe && { backgroundColor: Colors.primary }]}
              onPress={() => setRememberMe(!rememberMe)}
            >
              {rememberMe && <MaterialIcons name="check" size={16} color={Colors.white} />}
            </TouchableOpacity>
            <Text style={styles.rememberText}>Remember me</Text>
          </View>
          <TouchableOpacity onPress={() => {}}>
            <Text style={styles.forgot}>Forgot password?</Text>
          </TouchableOpacity>
          <CustomButton title="Login" onPress={handleLogin} variant="primary" style={styles.loginBtn} />
          <View style={styles.switchRow}>
            <Text style={styles.switchText}>Don’t have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
              <Text style={styles.switchLink}>Sign up</Text>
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
  input: { borderWidth: 1, borderColor: Colors.secondary, borderRadius: 8, padding: 12, marginBottom: 12, color: Colors.text },
  passwordContainer: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: Colors.secondary, borderRadius: 8, paddingHorizontal: 12, marginBottom: 12 },
  inputPassword: { flex: 1, paddingVertical: 12, color: Colors.text },
  error: { color: "#E53935", marginBottom: 8 },
  rememberRow: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  checkboxPlaceholder: { width: 20, height: 20, borderWidth: 1, borderColor: Colors.secondary, marginRight: 8, alignItems: "center", justifyContent: "center" },
  rememberText: { color: Colors.text },
  forgot: { color: Colors.primary, textAlign: "right", marginBottom: 16 },
  loginBtn: { marginVertical: 12 },
  switchRow: { flexDirection: "row", justifyContent: "center", marginTop: 12 },
  switchText: { color: Colors.text },
  switchLink: { color: Colors.primary, fontWeight: "600" },
});
