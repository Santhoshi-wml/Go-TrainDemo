import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AuthProvider } from "../components/context/AuthContext";
import CustomDrawer from "../components/screens/CustomDrawer";


export default function RootLayout() {
  return (
    <AuthProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Drawer
          drawerContent={(props) => <CustomDrawer {...props} />}
          screenOptions={{
            headerShown: false,
            drawerType: "slide",
            drawerStyle: {
              width: 280,
            },
          }}
        >
          <Drawer.Screen name="index" />
          <Drawer.Screen name="profile" />
        </Drawer>
      </GestureHandlerRootView>
    </AuthProvider >
  );
}
