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
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  cardSubtitle: {
    color: "#7A7A7A",
    marginTop: 4,
    marginBottom: 16,
  },
  infoBox: {
    backgroundColor: "#EEF4FF",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
  },
  infoText: {
    color: "#3B82F6",
    fontSize: 12,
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
    marginBottom: 20,
    color: "#000",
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

export default function ForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState(" ");
  const [loading, setLoading] = useState(false);

  const handleSendResetLink = () => {
    if (email.trim() === "") {
      Alert.alert("Error", "Please enter your email address");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push("/check-email");
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Forgot Password ?</Text>
      <Text style={styles.subtitle}>
        Don’t worry, we’ll help you reset it
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Password Reset</Text>
        <Text style={styles.cardSubtitle}>
          Enter your email to continue
        </Text>
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            We’ll send reset instructions to your registered email address
          </Text>
        </View>
        <Text style={styles.label}>Email Address</Text>

        <TextInput
          placeholder="you@company.com"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.7 }]}
          onPress={handleSendResetLink}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "Sending..." : "Send Reset Link"}
          </Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.footerText}>
        Remembered your password?{" "}
        <Text style={styles.linkText} onPress={() => router.push("/login")}>Sign in</Text>
      </Text>

    </View>
  );
}
