import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function OrganizationAccessScreen() {
  const router = useRouter();
  const [orgId, setOrgId] = useState("");

  const isValidOrgId = orgId.trim().length > 0;

  return (
    <View style={styles.container}>
      <MaterialCommunityIcons
        name="office-building"
        size={48}
        color="#d40849"
        style={{ alignSelf: "center", marginBottom: 12 }}
      />

      <Text style={styles.title}>Welcome to GoTrain</Text>
      <Text style={styles.subtitle}>
        Enter your organization ID to get started
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Organization Access</Text>
        <Text style={styles.cardSubtitle}>
          Connect to your workspace
        </Text>

        <Text style={styles.label}>Organization ID</Text>

        <View style={styles.inputBox}>
          <TextInput
            value={orgId}
            onChangeText={setOrgId}
            placeholder="datamites.com"
            placeholderTextColor="#9CA3AF"
            style={{ height: 44 }}
          />
        </View>

        {!isValidOrgId && (
          <Text style={styles.helperText}>
            Organization ID is required
          </Text>
        )}

        <TouchableOpacity
          style={[
            styles.button,
            !isValidOrgId && { opacity: 0.5 },
          ]}
          disabled={!isValidOrgId}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    marginTop: 8,
    textAlign: "center",
    color: "#7A7A7A",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 10,
    marginTop: 24,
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
  label: {
    fontWeight: "600",
    margin: 6,
  },
  inputBox: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  inputText: {
    height: 44,
    lineHeight: 44,
    color: "#9CA3AF",
  },
  helperText: {
    fontSize: 12,
    color: "#7A7A7A",
    marginTop: 8,
  },
  button: {
    backgroundColor: "#d40849",
    padding: 14,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "600",
  },


});
