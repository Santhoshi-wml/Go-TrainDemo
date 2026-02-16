import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AppFooter from "../layout/AppFooter";
import AppHeader from "../layout/AppHeader";

export default function CheckoutScreen() {
  const router = useRouter();

  // ✅ RECEIVE ALL REQUIRED PARAMS
  const { title, price, image, courseKey } = useLocalSearchParams();

  const coursePrice = Number((price as string)?.replace("$", "")) || 0;
  const tax = 0;
  const total = coursePrice + tax;

  const [processing, setProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const scaleAnim = useRef(new Animated.Value(0)).current;

  const playSuccessAnimation = () => {
    scaleAnim.setValue(0);
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const handlePayment = async () => {
    setProcessing(true);

    setTimeout(async () => {
      setProcessing(false);
      setShowSuccess(true);
      playSuccessAnimation();

      const purchasedCourse = {
        title,
        image,
        price,
        courseKey,
      };

      const stored = await AsyncStorage.getItem("myCourses");
      const myCourses = stored ? JSON.parse(stored) : [];

      myCourses.push(purchasedCourse);
      await AsyncStorage.setItem("myCourses", JSON.stringify(myCourses));

      setTimeout(() => {
        setShowSuccess(false);
        router.replace("/my-courses");
      }, 1800);
    }, 2000);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F7F7FB" }}>
      <AppHeader title="Checkout" showBack />

      <ScrollView style={styles.container}>

        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.back}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Checkout</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Items in your order</Text>

          <View style={styles.courseRow}>
            <Image source={{ uri: image as string }} style={styles.courseImage} />
            <View style={{ flex: 1 }}>
              <Text style={styles.courseTitle}>{title}</Text>
              <Text style={styles.basePrice}>
                Base Price: INR {coursePrice}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text>Subtotal</Text>
            <Text>INR {coursePrice}</Text>
          </View>

          <View style={styles.row}>
            <Text>Tax</Text>
            <Text>INR {tax}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.bold}>Item Total</Text>
            <Text style={styles.bold}>INR {total}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Payment Options</Text>

          <View style={styles.paymentMethod}>
            <Text>UPI</Text>
            <Text>›</Text>
          </View>

          <View style={styles.paymentMethod}>
            <Text>Cards</Text>
            <Text>›</Text>
          </View>

          <View style={styles.paymentMethod}>
            <Text>Net Banking</Text>
            <Text>›</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View>
          <Text style={{ fontSize: 12 }}>Amount Payable</Text>
          <Text style={styles.amount}>INR {total}</Text>
        </View>

        <TouchableOpacity
          style={styles.payBtn}
          disabled={processing}
          onPress={handlePayment}
        >
          {processing ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.payText}>Proceed to Payment</Text>
          )}
        </TouchableOpacity>
      </View>

      <Modal transparent visible={showSuccess}>
        <View style={styles.modalOverlay}>
          <View style={styles.successBox}>
            <Animated.Text
              style={[
                styles.checkMark,
                { transform: [{ scale: scaleAnim }] },
              ]}
            >
              ✓
            </Animated.Text>
            <Text style={styles.successText}>Payment Successful</Text>
            <Text style={styles.subText}>Course added to My Courses</Text>
          </View>
        </View>
      </Modal>
      <AppFooter />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  back: {
    fontSize: 22,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  cardTitle: {
    fontWeight: "700",
    marginBottom: 12,
  },

  courseRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  courseImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 12,
  },
  courseTitle: {
    fontWeight: "600",
    fontSize: 14,
  },
  basePrice: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 4,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 10,
  },
  bold: {
    fontWeight: "700",
  },

  paymentMethod: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
  },

  bottomBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
  },
  amount: {
    fontWeight: "700",
    fontSize: 16,
  },
  payBtn: {
    backgroundColor: "#d40849",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 10,
  },
  payText: {
    color: "#fff",
    fontWeight: "700",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  successBox: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 20,
    alignItems: "center",
    width: "80%",
  },
  checkMark: {
    fontSize: 60,
    color: "#22C55E",
    marginBottom: 10,
  },
  successText: {
    fontWeight: "700",
    fontSize: 18,
  },
  subText: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 4,
  },
});
