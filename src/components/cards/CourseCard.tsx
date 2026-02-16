import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CourseCard({ course }: any) {
  const router = useRouter();

  return (
    <View style={styles.card}>
      <Image source={{ uri: course.image }} style={styles.image} />

      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.author}>{course.author}</Text>

      <View style={styles.row}>
        <Text style={styles.rating}>⭐ {course.rating}</Text>
        <Text style={styles.students}>{course.students} students</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: "/course-player",
            params: {
              courseKey: course.courseKey,
            },
          })
        }
      >
        <Text style={styles.buttonText}>{course.action}</Text>
      </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 10,
    width: "48%",
    marginBottom: 16,
  },
  image: {
    height: 100,
    borderRadius: 10,
    marginBottom: 8,
  },
  title: {
    fontWeight: "600",
    fontSize: 13,
  },
  author: {
    fontSize: 11,
    color: "#6B7280",
    marginVertical: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  rating: {
    fontSize: 11,
  },
  students: {
    fontSize: 11,
    color: "#6B7280",
  },
  button: {
    backgroundColor: "#d40849",
    padding: 6,
    borderRadius: 8,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 12,
    textAlign: "center",
  },
});
