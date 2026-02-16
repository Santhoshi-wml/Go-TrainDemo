import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { allCourses } from "../courses/allCourses";
import { cloudCourses } from "../courses/cloudCourses";
import { itSoftwareCourses } from "../courses/itSoftwareCourses";
import AppFooter from "../layout/AppFooter";
import AppHeader from "../layout/AppHeader";

export default function ProductDetailScreen() {
  const router = useRouter();

  const [showAll, setShowAll] = useState(false);
  const [searchText, setSearchText] = useState("");

  const combinedCourses = [
    ...allCourses,
    ...itSoftwareCourses,
    ...cloudCourses,
  ];

  const productCourses = combinedCourses.map((course) => ({
    id: course.id,
    title: course.title,
    category: course.author ?? "Technology",
    price: "$49",
    save: "Save $20",
    image: course.image,
    courseKey: course.courseKey,
  }));

  const visibleCourses = showAll
    ? productCourses
    : productCourses.slice(0, 4);

  const filteredCourses = visibleCourses.filter((course) =>
    course.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={{ flex: 1 }}>
      <AppHeader title="Courses" showBack showProfile showLogout />

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

        {/* ================= HERO BANNER ================= */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>Upgrade Your Skills 🚀</Text>
          <Text style={styles.heroSubtitle}>
            Join 50,000+ learners building careers in tech
          </Text>
        </View>

        {/* ================= SEARCH ================= */}
        <View style={styles.searchBox}>
          <TextInput
            placeholder="Search your course"
            style={styles.searchInput}
            value={searchText}
            onChangeText={setSearchText}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {/* ================= CATEGORY FILTER ================= */}
        <Text style={styles.sectionTitle}>Top Categories</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 20 }}
        >
          {["Technology", "Business", "Cloud", "Data Science", "DevOps"].map(
            (item) => (
              <View key={item} style={styles.categoryChip}>
                <Text style={styles.categoryText}>{item}</Text>
              </View>
            )
          )}
        </ScrollView>

        {/* ================= TRENDING ================= */}
        <View style={styles.trendingHeader}>
          <Text style={styles.sectionTitle}>Trending Courses</Text>

          {!showAll && (
            <TouchableOpacity onPress={() => setShowAll(true)}>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          )}
        </View>

        {filteredCourses.map((course) => (
          <View key={course.id} style={styles.courseCard}>
            <Image
              source={
                typeof course.image === "string"
                  ? { uri: course.image }
                  : course.image
              }
              style={styles.courseImage}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.courseCategory}>{course.category}</Text>
              <Text style={styles.courseTitle}>{course.title}</Text>
              <Text style={styles.price}>
                {course.price} <Text style={styles.save}>{course.save}</Text>
              </Text>
            </View>

            <TouchableOpacity
              style={styles.arrowBtn}
              onPress={() =>
                router.push({
                  pathname: "/productcourseDetails",
                  params: {
                    courseKey: course.courseKey,
                    title: course.title,
                    price: course.price,
                    image: course.image,
                  },
                })
              }
            >
              <Text style={{ color: "#fff", fontSize: 16 }}>→</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* ================= PROMO SECTION ================= */}
        <View style={styles.promoCard}>
          <Text style={styles.promoTitle}>🎉 Limited Time Offer</Text>
          <Text style={styles.promoText}>
            Get 30% discount on all cloud certification courses this week.
          </Text>
        </View>

        {/* ================= INSTRUCTORS ================= */}
        <Text style={styles.sectionTitle}>Popular Instructors</Text>

        <View style={styles.instructorCard}>
          <View style={styles.avatar} />
          <View>
            <Text style={styles.instructorName}>Srikanth Chundi</Text>
            <Text style={styles.instructorDesc}>
              15+ years industry experience
            </Text>
          </View>
        </View>

        <View style={styles.instructorCard}>
          <View style={styles.avatar} />
          <View>
            <Text style={styles.instructorName}>Kavitha A</Text>
            <Text style={styles.instructorDesc}>
              Cloud & DevOps Specialist
            </Text>
          </View>
        </View>

      </ScrollView>

      <AppFooter />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 16,
  },

  heroCard: {
    backgroundColor: "#ec12a7",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },
  heroTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  heroSubtitle: {
    color: "#E0E7FF",
    marginTop: 6,
  },

  searchBox: {
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 46,
    justifyContent: "center",
    marginBottom: 20,
  },
  searchInput: {
    fontSize: 14,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },

  categoryChip: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: "500",
  },

  trendingHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  viewAll: {
    color: "#090dfd",
    fontWeight: "600",
  },

  courseCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    marginBottom: 14,
    alignItems: "center",
    elevation: 2,
  },
  courseImage: {
    width: 70,
    height: 70,
    borderRadius: 12,
    marginRight: 12,
  },
  courseCategory: {
    fontSize: 11,
    color: "#6B7280",
  },
  courseTitle: {
    fontSize: 13,
    fontWeight: "600",
    marginVertical: 4,
  },
  price: {
    fontSize: 13,
    fontWeight: "700",
    color: "#f70662",
  },
  save: {
    fontSize: 11,
    color: "#6B7280",
  },
  arrowBtn: {
    backgroundColor: "#f20c60",
    padding: 10,
    borderRadius: 10,
    marginLeft: 8,
  },

  promoCard: {
    backgroundColor: "#111827",
    borderRadius: 18,
    padding: 20,
    marginVertical: 20,
  },
  promoTitle: {
    color: "#fff",
    fontWeight: "700",
    marginBottom: 6,
  },
  promoText: {
    color: "#D1D5DB",
  },

  instructorCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22,
    backgroundColor: "#E5E7EB",
    marginRight: 12,
  },
  instructorName: {
    fontWeight: "600",
  },
  instructorDesc: {
    fontSize: 12,
    color: "#6B7280",
  },
});
