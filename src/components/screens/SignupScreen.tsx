import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9F8",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 20,
  },
  subtitle: {
    textAlign: "center",
    color: "#7A7A7A",
    marginTop: 8,
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    marginBottom: 30,
  },
  avatarWrapper: {
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: "#d40849",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 28,
    color: "#d40849",
  },
  avatarLabel: {
    marginTop: 6,
    color: "#7A7A7A",
    fontSize: 12,
  },
  sectionTitle: {
    fontWeight: "600",
    marginBottom: 10,
    marginTop: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  inputHalf: {
    width: "48%",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 14,
    marginBottom: 14,
    color: "#000",
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 14,
    marginBottom: 14,
    color: "#000",
  },
  genderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  genderBtn: {
    width: "30%",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 12,
    alignItems: "center",
  },
  genderBtnActive: {
    width: "30%",
    borderWidth: 1,
    borderColor: "#d40849",
    backgroundColor: "#E8F3ED",
    borderRadius: 10,
    padding: 12,
    alignItems: "center",
  },
  genderTextActive: {
    color: "#4F8F6A",
    fontWeight: "600",
  },
  error: {
    color: "red",
    fontSize: 12,
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#d40849",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});


type ErrorsType = {
  firstName?: string;
  lastName?: string;
  email?: string;
  username?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
};


export default function SignupScreen() {
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("Male");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);

  const [errors, setErrors] = useState<ErrorsType>({});
  const [isFormValid, setIsFormValid] = useState(false);


  const validateForm = () => {
    let newErrors: ErrorsType = {};

    if (!firstName.trim()) newErrors.firstName = "First name is required";
    if (!lastName.trim()) newErrors.lastName = "Last name is required";
    if (!email.trim() || !email.includes("@"))
      newErrors.email = "Enter a valid email";
    if (!username.trim()) newErrors.username = "Username is required";
    if (phone.trim().length !== 10)
      newErrors.phone = "Enter 10 digit phone number";
    if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (confirmPassword !== password)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  useEffect(() => {
    const valid =
      firstName.trim().length > 0 &&
      lastName.trim().length > 0 &&
      email.trim().includes("@") &&
      username.trim().length > 0 &&
      phone.trim().length === 10 &&
      password.length >= 6 &&
      confirmPassword === password;

    setIsFormValid(valid);
  }, [
    firstName,
    lastName,
    email,
    username,
    phone,
    password,
    confirmPassword,
  ]);


  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setProfilePhoto(result.assets[0].uri);
    }
  };


  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Join Our Learning Community</Text>
      <Text style={styles.subtitle}>Create your account</Text>

      <View style={styles.card}>
        <TouchableOpacity style={styles.avatarWrapper} onPress={pickImage}>
          {profilePhoto ? (
            <Image source={{ uri: profilePhoto }} style={styles.avatar} />
          ) : (
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>+</Text>
            </View>
          )}
          <Text style={styles.avatarLabel}>Profile Photo</Text>
        </TouchableOpacity>

        <View style={styles.row}>
          <TextInput
            placeholder="First Name"
            style={styles.inputHalf}
            value={firstName}
            onChangeText={setFirstName}
            placeholderTextColor="black"
          />
          <TextInput
            placeholder="Last Name"
            style={styles.inputHalf}
            value={lastName}
            onChangeText={setLastName}
            placeholderTextColor="black"
          />
        </View>

        {errors.firstName && <Text style={styles.error}>{errors.firstName}</Text>}
        {errors.lastName && <Text style={styles.error}>{errors.lastName}</Text>}

        <TextInput
          placeholder="Email Address"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholderTextColor="black"
        />
        {errors.email && <Text style={styles.error}>{errors.email}</Text>}

        <TextInput
          placeholder="Username"
          style={styles.input}
          value={username}
          onChangeText={setUsername}
          placeholderTextColor="black"
        />
        {errors.username && <Text style={styles.error}>{errors.username}</Text>}

        <TextInput
          placeholder="Phone Number"
          style={styles.input}
          keyboardType="number-pad"
          value={phone}
          onChangeText={(t) => setPhone(t.replace(/[^0-9]/g, ""))}
          placeholderTextColor="black"
        />
        {errors.phone && <Text style={styles.error}>{errors.phone}</Text>}

        <TextInput
          placeholder="Password"
          style={styles.input}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          placeholderTextColor="black"
        />
        {errors.password && <Text style={styles.error}>{errors.password}</Text>}

        <TextInput
          placeholder="Confirm Password"
          style={styles.input}
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholderTextColor="black"
        />
        {errors.confirmPassword && (
          <Text style={styles.error}>{errors.confirmPassword}</Text>
        )}

        <TouchableOpacity
          style={[styles.button, !isFormValid && { opacity: 0.5 }]}
          disabled={false}
          onPress={async () => {
            console.log("BUTTON CLICKED");

            const isValid = validateForm();
            console.log("FORM VALID:", isValid);

            if (!isValid) return;

            console.log("SAVING USER");

            await AsyncStorage.setItem(
              "user",
              JSON.stringify({ username, email, profilePhoto })
            );
            await AsyncStorage.setItem("isLoggedIn", "true");

            console.log("NAVIGATING TO HOME");
            router.replace("/home");
          }}

        >
          <Text style={styles.buttonText}>Create Account</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
