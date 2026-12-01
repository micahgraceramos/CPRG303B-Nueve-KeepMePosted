import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CourseTag from "../../components/CourseTag";
import { useTasks } from "../../context/TaskContext";
import { useTheme } from "../../context/ThemeContext";
import {
  addDays,
  dayNumber,
  daysFromToday,
  formatDate,
  formatTime,
  shortDay,
  shortMonth,
  todayKey,
} from "../../dates";

//Upcoming: a 7-day strip
//Tap a day to see only that day. Tap it again (or Show all) to go back.
const Upcoming = () => {
  const { colours } = useTheme();
  const { tasks } = useTasks();
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const week = [0, 1, 2, 3, 4, 5, 6].map((n) => addDays(todayKey(), n));

  const notDone = tasks.filter((task) => !task.completed);
  const shown =
    selectedDay === null
      ? notDone.filter((t) => daysFromToday(t.due_date) >= 0 && daysFromToday(t.due_date) <= 30)
      : notDone.filter((t) => t.due_date === selectedDay);

  const pickDay = (day: string) => {
    setSelectedDay(day === selectedDay ? null : day);
  };

  return (
    <SafeAreaView edges={["top"]} style={[styles.screen, { backgroundColor: colours.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View>
          <Text style={[styles.title, { color: colours.text }]}>Upcoming</Text>
          <Text style={[styles.subtitle, { color: colours.muted }]}>
            Tap a day to see what’s due.
          </Text>
        </View>

        <View style={styles.strip}>
          {week.map((day) => {
            const picked = day === selectedDay;
            const hasTasks = notDone.some((t) => t.due_date === day);
            return (
              <Pressable
                key={day}
                onPress={() => pickDay(day)}
                style={[
                  styles.day,
                  {
                    backgroundColor: picked ? colours.primary : colours.surface,
                    borderColor: picked ? colours.primary : colours.border,
                  },
                ]}
              >
                <Text style={[styles.dayName, { color: picked ? colours.onPrimary : colours.muted }]}>
                  {shortDay(day)}
                </Text>
                <Text style={[styles.dayNumber, { color: picked ? colours.onPrimary : colours.text }]}>
                  {dayNumber(day)}
                </Text>
                <View
                  style={[
                    styles.dot,
                    { backgroundColor: hasTasks ? (picked ? colours.onPrimary : colours.primary) : "transparent" },
                  ]}
                />
              </Pressable>
            );
          })}
        </View>

        <View style={styles.spread}>
          <Text style={[styles.heading, { color: colours.text }]}>
            {selectedDay === null ? "Next 30 days" : formatDate(selectedDay)}
          </Text>
          {selectedDay !== null ? (
            <Pressable onPress={() => setSelectedDay(null)} hitSlop={10}>
              <Text style={[styles.link, { color: colours.link }]}>Show all</Text>
            </Pressable>
          ) : null}
        </View>

        {shown.length === 0 ? (
          <Text style={[styles.body, { color: colours.muted }]}>
            {selectedDay === null ? "Nothing coming up. Nice!" : "Nothing due this day."}
          </Text>
        ) : (
          shown.map((task) => (
            <Pressable
              key={task.id}
              onPress={() => router.push(`/task/${task.id}`)}
              style={[styles.row, { backgroundColor: colours.surface, borderColor: colours.border }]}
            >
              <View style={[styles.dateBox, { backgroundColor: colours.primaryTint }]}>
                <Text style={[styles.dateMonth, { color: colours.primaryDark }]}>
                  {shortMonth(task.due_date).toUpperCase()}
                </Text>
                <Text style={[styles.dateDay, { color: colours.primaryDark }]}>
                  {dayNumber(task.due_date)}
                </Text>
              </View>

              <View style={styles.grow}>
                <Text style={[styles.rowTitle, { color: colours.text }]} numberOfLines={2}>
                  {task.title}
                </Text>
                <View style={styles.meta}>
                  <CourseTag course={task.course} />
                  <Text style={[styles.small, { color: colours.muted }]}>
                    {task.due_time ? formatTime(task.due_time) : "Any time"}
                  </Text>
                </View>
              </View>

              <Ionicons name="chevron-forward" size={20} color={colours.muted} />
            </Pressable>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Upcoming;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
    gap: 18,
  },
  title: {
    fontSize: 26,
    lineHeight: 34,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 15,
  },
  strip: {
    flexDirection: "row",
    gap: 6,
  },
  day: {
    flex: 1, 
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    gap: 2,
  },
  dayName: {
    fontSize: 12,
    fontWeight: "600",
  },
  dayNumber: {
    fontSize: 17,
    fontWeight: "700",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  spread: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heading: {
    fontSize: 16,
    fontWeight: "700",
  },
  link: {
    fontSize: 15,
    fontWeight: "600",
  },
  body: {
    fontSize: 15,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    marginTop: -8, 
  },
  dateBox: {
    width: 48,
    height: 52,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  dateMonth: {
    fontSize: 11,
    fontWeight: "700",
  },
  dateDay: {
    fontSize: 18,
    fontWeight: "700",
  },
  grow: {
    flex: 1,
    gap: 6,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: "500",
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  small: {
    fontSize: 13,
  },
});
