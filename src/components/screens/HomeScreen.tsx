import AsyncStorage from "@react-native-async-storage/async-storage";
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
import CourseCard from "../cards/CourseCard";
import { allCourses } from "../courses/allCourses";
import { cloudCourses } from "../courses/cloudCourses";
import { itSoftwareCourses } from "../courses/itSoftwareCourses";
import AppFooter from "../layout/AppFooter";
import AppHeader from "../layout/AppHeader";

export default function HomeScreen() {
  const router = useRouter();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [username, setUsername] = useState<string | null>(null);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");

  /* ================= LOAD USER ================= */
  useEffect(() => {
    const loadUser = async () => {
      const storedUser = await AsyncStorage.getItem("user");
      if (storedUser) {
        const user = JSON.parse(storedUser);
        setUsername(user.username);
        setProfilePhoto(user.profilePhoto);
      }
    };
    loadUser();
  }, []);

  /* ================= FILTER COURSES ================= */
  const getCourses = () => {
    let courses;

    if (selectedCategory === "Cloud Computing") {
      courses = cloudCourses;
    } else if (selectedCategory === "IT & Software") {
      courses = itSoftwareCourses;
    } else {
      courses = allCourses;
    }

    if (searchText.trim() !== "") {
      courses = courses.filter((course) =>
        course.title.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    return courses;
  };

  return (
    <View style={{ flex: 1 }}>

      <AppHeader title="Home" showProfile showLogout />
      <ScrollView >
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 20, marginLeft: 20, marginTop: 20 }}>
          {profilePhoto ? (<Image source={{ uri: profilePhoto }} style={{ width: 60, height: 60, borderRadius: 30, marginRight: 10, }} />)
            :
            (<View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "#E5E7EB", marginRight: 10, }} />)}
          <View> <Text style={styles.welcome}> Welcome back, {username ?? "User"} </Text>
            <Text style={styles.subtitle}> Let’s continue your learning journey </Text>
          </View>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureTitle}>Explore Courses</Text>
          <Text style={styles.featureText}>
            Learn from industry experts and boost your career
          </Text>

          <TouchableOpacity
            style={styles.getStartedBtn}
            onPress={() => router.push("/product-detail")}
          >
            <Text style={styles.getStartedText}>Get Started</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchBox}>
          <Text style={{ fontSize: 16 }}>🔍</Text>
          <TextInput
            placeholder="Search courses..."
            value={searchText}
            onChangeText={setSearchText}
            style={styles.searchInput}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginVertical: 15 }}
        >
          {["All", "Cloud Computing", "IT & Software"].map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setSelectedCategory(item)}
              style={[
                styles.filterChip,
                selectedCategory === item && styles.filterChipActive,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedCategory === item && styles.filterTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.courseGrid}>
          {getCourses().map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </View>

        <View style={{ marginTop: 30 }}>
          <Text style={styles.sectionTitle}>Continue Learning</Text>

          <View style={styles.continueCard}>
            <Text style={{ fontWeight: "600" }}>
              React Native for Beginners
            </Text>
            <Text style={{ fontSize: 12, color: "#6B7280", marginVertical: 8 }}>
              65% Completed
            </Text>

            <View style={styles.progressBg}>
              <View style={styles.progressFill} />
            </View>
          </View>
        </View>

        <View style={styles.statsCard}>
          <Text style={styles.sectionTitle}>Your Learning Stats</Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Courses</Text>
            </View>

            <View style={styles.statBox}>
              <Text style={styles.statNumber}>45h</Text>
              <Text style={styles.statLabel}>Watched</Text>
            </View>

            <View style={styles.statBox}>
              <Text style={styles.statNumber}>6</Text>
              <Text style={styles.statLabel}>Certificates</Text>
            </View>
          </View>
        </View>

        {/* ================= PROMO ================= */}
        <View style={styles.promoCard}>
          <Text style={styles.promoTitle}>Upgrade to Pro 🚀</Text>
          <Text style={styles.promoText}>
            Get unlimited access to all premium courses and certificates.
          </Text>

          <TouchableOpacity style={styles.promoBtn}>
            <Text style={{ color: "#fff", fontWeight: "600" }} onPress={() => router.push("/product-detail")}>
              Upgrade Now
            </Text>
          </TouchableOpacity>
        </View>

        {/* ================= TESTIMONIAL ================= */}
        <View style={{ marginTop: 30 }}>
          <Text style={{
            fontSize: 16,
            fontWeight: "700",
            marginBottom: 15,
          }}>
            What Our Learners Say
          </Text>

          <View style={{
            backgroundColor: "#FFFFFF",
            padding: 20,
            borderRadius: 20,
            elevation: 2,
            paddingBottom: 10,
          }}>
            <Text style={{ fontSize: 13, color: "#374151" }}>
              This platform helped me switch my career into tech.
              The courses are well structured and practical.
            </Text>

            <Text style={{
              marginTop: 10,
              fontWeight: "600",
            }}>
              – Aashika
            </Text>
          </View>
          <View style={{
            backgroundColor: "#FFFFFF",
            padding: 20,
            borderRadius: 20,
            elevation: 2,
            paddingTop: 10,
          }}>
            <Text style={{ fontSize: 13, color: "#374151" }}>
              This platform helped me to learn tech courses.
              The courses are well job oriented and practical.
            </Text>

            <Text style={{
              marginTop: 10,
              fontWeight: "600",
            }}>
              – Kushal
            </Text>
          </View>
          <View style={{
            backgroundColor: "#FFFFFF",
            padding: 20,
            borderRadius: 20,
            elevation: 2,
            paddingTop: 10,
          }}>
            <Text style={{ fontSize: 13, color: "#374151" }}>
              This platform helped me to learn tech courses.
              The courses are well job oriented and practical.
            </Text>

            <Text style={{
              marginTop: 10,
              fontWeight: "600",
            }}>
              – TejaSree
            </Text>
          </View>

        </View>

      </ScrollView>

      <AppFooter />
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  welcomeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  avatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#E5E7EB",
    marginRight: 15,
  },
  welcomeSmall: {
    fontSize: 14,
    color: "#6B7280",
  },
  welcomeName: {
    fontSize: 20,
    fontWeight: "700",
  },
  welcome: {
    fontSize: 20,
    fontWeight: "700",
  },

  subtitle: {
    fontSize: 13,
    color: "#6B7280",
  },

  featureCard: {
    backgroundColor: "#b53ff0",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
  featureText: {
    marginTop: 8,
    color: "#fff",
    fontSize: 13,
  },
  getStartedBtn: {
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginTop: 15,
    alignSelf: "flex-start",
  },
  getStartedText: {
    color: "#d40849",
    fontWeight: "600",
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 15,
    elevation: 2,
  },
  searchInput: {
    marginLeft: 10,
    flex: 1,
  },

  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginRight: 10,
    backgroundColor: "#fff",
  },
  filterChipActive: {
    backgroundColor: "#d40849",
    borderColor: "#d40849",
  },
  filterText: {
    fontSize: 13,
    color: "#374151",
  },
  filterTextActive: {
    color: "#fff",
    fontWeight: "600",
  },

  courseGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 15,
  },

  continueCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
  },
  progressBg: {
    height: 6,
    backgroundColor: "#E5E7EB",
    borderRadius: 5,
  },
  progressFill: {
    width: "65%",
    height: 6,
    backgroundColor: "#d40849",
    borderRadius: 5,
  },

  statsCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginTop: 30,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statBox: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 22,
    fontWeight: "700",
    color: "#d40849",
  },
  statLabel: {
    fontSize: 12,
    color: "#6B7280",
  },

  promoCard: {
    marginTop: 30,
    backgroundColor: "#111827",
    borderRadius: 20,
    padding: 20,
  },
  promoTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  promoText: {
    color: "#D1D5DB",
    fontSize: 13,
    marginVertical: 8,
  },
  promoBtn: {
    backgroundColor: "#d40849",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginTop: 10,
  },
});
