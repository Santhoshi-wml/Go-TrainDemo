import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { DrawerActions } from "@react-navigation/native";
import { useNavigation, useRouter } from "expo-router";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";


type Props = {
  title: string;
  showBack?: boolean;
  showProfile?: boolean;
  showLogout?: boolean;
};

export default function AppHeader({
  title,
  showBack = false,
  showProfile = false,
  showLogout = false,
}: Props) {
  const router = useRouter();
  const navigation = useNavigation();


  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          // Just navigate to login
          router.replace("/login");
        },
      },
    ]);
  };


  return (
    <View style={styles.container}>
      {/* LEFT SECTION */}
      <View style={styles.leftSection}>
        {showBack && (
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backBtn}
          >
            <MaterialIcons name="arrow-back-ios" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        )}

        {/* LOGO + BRAND */}
        <View style={styles.brandRow}>
          <View style={styles.logoCircle}>
            <MaterialCommunityIcons
              name="train-car"
              size={18}
              color="#FFFFFF"
            />
          </View>
          <Text style={styles.brand}>GoTrain</Text>
        </View>
      </View>

      {/* TITLE CENTER */}
      <Text style={styles.title}>{title}</Text>

      {/* RIGHT SECTION */}
      <View style={styles.rightSection}>
        {showProfile && (
          <TouchableOpacity
            style={{ marginRight: 10 }}
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          >
            <MaterialCommunityIcons
              name="account-circle"
              size={28}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        )}


        {showLogout && (
          <TouchableOpacity onPress={handleLogout}>
            <MaterialCommunityIcons
              name="logout"
              size={24}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 80,
    paddingTop: 30,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#d40849",
    borderBottomWidth: 1,
    borderColor: "#1E293B",
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
  },

  rightSection: {
    flexDirection: "row",
    alignItems: "center",
  },

  backBtn: {
    marginRight: 6,
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  logoCircle: {
    backgroundColor: "#06dee9",
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },

  brand: {
    fontSize: 18,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 1,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#CBD5E1",
  },
});
