import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AppFooter from "../layout/AppFooter";
import AppHeader from "../layout/AppHeader";

export default function ProductCourseDetails() {
  const router = useRouter();
  const { title, price, image, courseKey } = useLocalSearchParams();

  return (
    <View style={{ flex: 1 }}>
      <AppHeader title="Course Player" showBack showProfile showLogout />

      <ScrollView style={styles.container}>
        {/* HEADER */}
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>

        {/* IMAGE */}
        <Image
          source={{ uri: image as string }}
          style={styles.image}
        />

        {/* DETAILS */}
        <Text style={styles.title}>{title}</Text>

        <Text style={styles.category}>Technology Course</Text>

        <Text style={styles.price}>{price}</Text>

        <Text style={styles.description}>
          This course will help you master {title}. You will learn step by step
          concepts with practical examples and real-world use cases.
        </Text>

        {/* FEATURES */}
        <View style={styles.features}>
          <Text>✅ Lifetime access</Text>
          <Text>✅ Beginner friendly</Text>
          <Text>✅ Certificate included</Text>
        </View>

        {/* BUY BUTTON */}
        <TouchableOpacity
          style={styles.buyBtn}
          onPress={() =>
            router.push({
              pathname: "/checkout",
              params: {
                title,
                price,
                image,
                courseKey,
              },
            })
          }
        >
          <Text style={styles.buyText}>Buy Now</Text>
        </TouchableOpacity>

      </ScrollView>
      <AppFooter />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7FB",
    padding: 16,
  },
  back: {
    fontSize: 16,
    marginBottom: 10,
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 16,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 6,
  },
  category: {
    color: "#6B7280",
    marginBottom: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: "700",
    color: "#d40849",
    marginBottom: 12,
  },
  description: {
    color: "#374151",
    lineHeight: 22,
    marginBottom: 16,
  },
  features: {
    marginBottom: 20,
  },
  buyBtn: {
    backgroundColor: "#d40849",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buyText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
