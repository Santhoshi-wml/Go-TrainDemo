import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { usePathname, useRouter } from "expo-router";
import { StyleSheet, TouchableOpacity, View } from "react-native";

export default function AppFooter() {
  const router = useRouter();
  const pathname = usePathname();

  const tabs: {
    path: "/home" | "/my-courses";
    icon: string;
    IconComponent: any;
  }[] = [
      {
        path: "/home",
        icon: "home",
        IconComponent: MaterialIcons,
      },
      {
        path: "/my-courses",
        icon: "book-open-variant",
        IconComponent: MaterialCommunityIcons,
      },
    ];


  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = pathname === tab.path;
        const Icon = tab.IconComponent;

        return (
          <TouchableOpacity
            key={tab.path}
            onPress={() => router.replace(tab.path)}
            style={styles.tab}
          >
            <Icon
              name={tab.icon as any}
              size={26}
              color={isActive ? "#0206fe" : "#ee5a05"}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 70,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
    elevation: 8,
  },
  tab: {
    alignItems: "center",
  },
});
