import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9F8",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    marginTop: 8,
    color: "#7A7A7A",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  cardSubtitle: {
    color: "#7A7A7A",
    marginBottom: 16,
    marginTop: 4,
  },
  label: {
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 14,
    marginBottom: 14,
    color: "#000",
  },
  forgotText: {
    textAlign: "right",
    color: "#d40849",
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#d40849",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  footerText: {
    textAlign: "center",
    marginTop: 20,
    color: "#6B7280",
  },
  linkText: {
    color: "#d40849",
    fontWeight: "600",
  },
});

export default function LoginScreen() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert("Error", "Please enter username and password");
      return;
    }

    const storedUser = await AsyncStorage.getItem("user");

    if (storedUser) {
      const user = JSON.parse(storedUser);

      if (user.username === username) {
        await AsyncStorage.setItem("isLoggedIn", "true");
        router.replace("/home");
        return;
      }
    }

    // 🔹 2. Demo credentials (fallback)
    if (username === "demo" && password === "123456") {
      await AsyncStorage.setItem("isLoggedIn", "true");
      router.replace("/home");
      return;
    }

    Alert.alert("Login Failed", "Invalid username or password");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In to Your Account</Text>
      <Text style={styles.subtitle}>
        Sign in to continue your learning journey
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Sign In</Text>
        <Text style={styles.cardSubtitle}>Access your account</Text>

        <Text style={styles.label}>Username</Text>
        <TextInput
          placeholder="Enter Username"
          style={styles.input}
          placeholderTextColor="#9CA3AF"
          value={username}
          onChangeText={setUsername}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          placeholder="Enter Password"
          secureTextEntry
          style={styles.input}
          placeholderTextColor="#9CA3AF"
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity>
          <Text
            style={styles.forgotText}
            onPress={() => router.push("/forgotpassword")}
          >
            Forgot password?
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          Don’t have an account?{" "}
          <Text
            style={styles.linkText}
            onPress={() => router.push("/signup")}
          >
            Sign up
          </Text>
        </Text>
      </View>
    </View>
  );
}
