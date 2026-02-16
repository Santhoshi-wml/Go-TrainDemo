import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import { coursePlaylists } from "../data/coursePlaylists";

export default function CoursePlayerScreen() {
  const router = useRouter();
  const { courseKey } = useLocalSearchParams();

  const key = Array.isArray(courseKey) ? courseKey[0] : courseKey;
  const course = key
    ? coursePlaylists[key as keyof typeof coursePlaylists]
    : null;

  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);

  if (!course) {
    return (
      <View style={styles.center}>
        <Text>Course not found</Text>
        <Text>Received key: {String(courseKey)}</Text>
      </View>
    );
  }

  const currentLesson = course.lessons[currentLessonIndex];

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {course.title}
        </Text>
      </View>

      {/* YOUTUBE PLAYER */}
      <YoutubePlayer
        height={220}
        play={true}
        videoId={currentLesson.videoId}
      />

      {/* NOW PLAYING */}
      <View style={styles.nowPlaying}>
        <Text style={styles.tag}>Now Playing</Text>
        <Text style={styles.lessonTitle}>
          {currentLesson.title}
        </Text>
      </View>

      {/* LESSON LIST */}
      <View style={styles.module}>
        {course.lessons.map((lesson, index) => (
          <TouchableOpacity
            key={lesson.id}
            style={[
              styles.lesson,
              index === currentLessonIndex && styles.lessonActive,
            ]}
            onPress={() => setCurrentLessonIndex(index)}
          >
            <Text>{lesson.title}</Text>
            {index === currentLessonIndex && (
              <Text style={styles.playing}>Playing</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* FOOTER */}
      <View style={styles.footer}>
        <TouchableOpacity
          disabled={currentLessonIndex === 0}
          onPress={() => setCurrentLessonIndex((i) => i - 1)}
          style={styles.footerBtnDisabled}
        >
          <Text>Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity
          disabled={currentLessonIndex === course.lessons.length - 1}
          onPress={() => setCurrentLessonIndex((i) => i + 1)}
          style={styles.footerBtn}
        >
          <Text style={{ color: "#fff" }}>Next →</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9F8",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  back: {
    fontSize: 22,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
  },
  nowPlaying: {
    padding: 16,
  },
  tag: {
    color: "#d40849",
    fontSize: 12,
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 4,
  },
  module: {
    backgroundColor: "#fff",
    margin: 16,
    borderRadius: 12,
    padding: 12,
  },
  lesson: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#E5E7EB",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  lessonActive: {
    backgroundColor: "#E8F3ED",
  },
  playing: {
    color: "#4F8F6A",
    fontWeight: "600",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
  },
  footerBtn: {
    backgroundColor: "#d40849",
    padding: 12,
    borderRadius: 10,
  },
  footerBtnDisabled: {
    backgroundColor: "#E5E7EB",
    padding: 12,
    borderRadius: 10,
  },
});
