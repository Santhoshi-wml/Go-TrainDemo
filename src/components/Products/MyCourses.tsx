import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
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

type MyCourse = {
  title: string;
  image: string;
  price: string;
  courseKey: string;
};

export default function MyCoursesScreen() {
  const router = useRouter();
  const [courses, setCourses] = useState<MyCourse[]>([]);

  // 🔹 Load purchased courses
  useEffect(() => {
    const loadCourses = async () => {
      const stored = await AsyncStorage.getItem("myCourses");
      if (stored) {
        setCourses(JSON.parse(stored));
      }
    };

    loadCourses();
  }, []);
  useEffect(() => {
    const debugClear = async () => {
      await AsyncStorage.removeItem("myCourses");
      console.log("Old myCourses cleared");
    };

    debugClear();
  }, []);


  return (
    <View style={{ flex: 1 }}>

      <AppHeader title="My Courses" />

      <ScrollView style={styles.container}>
        <Text style={styles.title}>My Courses</Text>

        {courses.length === 0 && (
          <Text style={styles.emptyText}>
            You have not purchased any courses yet
          </Text>
        )}

        {courses.map((course, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/course-player",
                params: {
                  courseKey: course.courseKey, // ✅ VERY IMPORTANT
                },
              })
            }
          >
            <Image source={{ uri: course.image }} style={styles.image} />

            <View style={{ flex: 1 }}>
              <Text style={styles.courseTitle}>{course.title}</Text>
              <Text style={styles.price}>{course.price}</Text>
              <Text style={styles.tapText}>Tap to continue learning</Text>
            </View>
          </TouchableOpacity>
        ))}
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
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
  },
  emptyText: {
    textAlign: "center",
    color: "#6B7280",
    marginTop: 40,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    alignItems: "center",
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 12,
  },
  courseTitle: {
    fontSize: 14,
    fontWeight: "600",
  },
  price: {
    fontSize: 13,
    color: "#FF8A3D",
    fontWeight: "700",
    marginTop: 4,
  },
  tapText: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
  },
});
