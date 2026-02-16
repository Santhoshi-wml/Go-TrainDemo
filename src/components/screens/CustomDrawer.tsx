import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { DrawerContentScrollView } from "@react-navigation/drawer";
import { useRouter } from "expo-router";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "../context/AuthContext";

export default function CustomDrawer(props: any) {
  const router = useRouter();
  const { user, logout } = useAuth();

  return (
    <View style={{ flex: 1 }}>
      <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
        {/* PROFILE HEADER */}
        <View style={styles.profileSection}>
          {user?.profilePhoto ? (
            <Image
              source={{ uri: user.profilePhoto }}
              style={styles.avatar}
            />
          ) : (
            <View
              style={[
                styles.avatar,
                {
                  backgroundColor: "#fff",
                  justifyContent: "center",
                  alignItems: "center",
                },
              ]}
            >
              <Text style={{ fontSize: 30, fontWeight: "700", color: "#d40849" }}>
                {user?.name?.charAt(0).toUpperCase() ?? "U"}
              </Text>
            </View>
          )}

          <Text style={styles.name}>
            {user?.name ?? "User"}
          </Text>

          <Text style={styles.email}>
            {user?.email ?? "user@email.com"}
          </Text>

        </View>

        {/* MENU ITEMS */}
        <View style={styles.menuSection}>
          <DrawerItem
            icon="account-outline"
            label="My Profile"
            onPress={() => router.push("/profile")}
          />
          <DrawerItem
            icon="ticket-outline"
            label="My Bookings"
            onPress={() => { }}
          />
          <DrawerItem
            icon="heart-outline"
            label="Wishlist"
            onPress={() => { }}
          />
          <DrawerItem
            icon="cog-outline"
            label="Settings"
            onPress={() => { }}
          />
        </View>
      </DrawerContentScrollView>

      {/* LOGOUT */}
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={async () => {
          await logout();
          router.replace("/login");
        }}
      >

        <MaterialCommunityIcons
          name="logout"
          size={22}
          color="#fff"
        />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

function DrawerItem({
  icon,
  label,
  onPress,
}: {
  icon: any;
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.drawerItem} onPress={onPress}>
      <MaterialCommunityIcons name={icon} size={22} color="#334155" />
      <Text style={styles.drawerLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  profileSection: {
    backgroundColor: "#d40849",
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: "#fff",
    marginBottom: 12,
  },

  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
  },

  email: {
    fontSize: 14,
    color: "#f1f5f9",
  },

  menuSection: {
    marginTop: 20,
    paddingHorizontal: 20,
  },

  drawerItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
  },

  drawerLabel: {
    marginLeft: 15,
    fontSize: 16,
    fontWeight: "500",
    color: "#334155",
  },

  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#1E293B",
  },

  logoutText: {
    color: "#fff",
    fontSize: 16,
    marginLeft: 12,
    fontWeight: "600",
  },
});
