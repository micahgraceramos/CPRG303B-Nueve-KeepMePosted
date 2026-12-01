import { Ionicons } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AddButton from "../../components/AddButton";
import CourseTag from "../../components/CourseTag";
import TaskRow from "../../components/TaskRow";
import { useTasks } from "../../context/TaskContext";
import { useTheme } from "../../context/ThemeContext";
import { daysFromToday, dueText, formatTime, todayText } from "../../dates";

const Home = () => {
  const { colours } = useTheme();
  const { tasks } = useTasks();

  
  const notDone = tasks.filter((task) => !task.completed);
  const dueSoon = notDone.find((task) => {
    const days = daysFromToday(task.due_date);
    return days === 0 || days === 1;
  });
  const nextAssessment = notDone.find(
    (task) => task.type !== "task" && daysFromToday(task.due_date) >= 0
  );
  const todaysTasks = tasks.filter((task) => daysFromToday(task.due_date) === 0);

  const countdown = (dueDate: string) => {
    const days = daysFromToday(dueDate);
    if (days === 0) return "Today";
    if (days === 1) return "Tomorrow";
    return `In ${days} days`;
  };

  return (
    <SafeAreaView edges={["top"]} style={[styles.screen, { backgroundColor: colours.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.date, { color: colours.muted }]}>{todayText()}</Text>
        <View style={styles.titleRow}>
          <Text style={[styles.title, { color: colours.text }]}>Hi, let’s plan today</Text>
          <Ionicons name="sparkles" size={20} color={colours.sparkle} />
        </View>

        {tasks.length === 0 ? (
          <View style={[styles.card, styles.empty, { backgroundColor: colours.surface, borderColor: colours.border }]}>
            <Ionicons name="clipboard-outline" size={40} color={colours.primary} />
            <Text style={[styles.heading, { color: colours.text }]}>No tasks yet</Text>
            <Text style={[styles.body, styles.centre, { color: colours.muted }]}>
              Add your first assignment, quiz or exam and KeepMePosted will remind you before it’s due.
            </Text>
            <Pressable
              onPress={() => router.push("/task-form")}
              style={[styles.button, { backgroundColor: colours.primary }]}
            >
              <Text style={[styles.buttonText, { color: colours.onPrimary }]}>Add your first task</Text>
            </Pressable>
          </View>
        ) : (
          <>
            {dueSoon ? (
              <Pressable
                onPress={() => router.push(`/task/${dueSoon.id}`)}
                style={[styles.banner, { backgroundColor: colours.alertBackground, borderColor: colours.alertBorder }]}
              >
                <Ionicons name="notifications" size={22} color={colours.alert} />
                <View style={styles.grow}>
                  <Text style={[styles.bannerLabel, { color: colours.alert }]}>Due soon</Text>
                  <Text style={[styles.body, { color: colours.text }]}>{dueSoon.title}</Text>
                  <Text style={[styles.small, { color: colours.muted }]}>
                    {dueText(dueSoon.due_date, dueSoon.due_time)}
                  </Text>
                </View>
              </Pressable>
            ) : null}

            {nextAssessment ? (
              <View style={styles.section}>
                <Text style={[styles.heading, { color: colours.text }]}>Next assessment</Text>
                <Pressable
                  onPress={() => router.push(`/task/${nextAssessment.id}`)}
                  style={[styles.card, { backgroundColor: colours.surface, borderColor: colours.border }]}
                >
                  <View style={styles.spread}>
                    <CourseTag course={nextAssessment.course} />
                    <Text style={[styles.countdown, { color: colours.alert }]}>
                      {countdown(nextAssessment.due_date)}
                    </Text>
                  </View>
                  <Text style={[styles.cardTitle, { color: colours.text }]}>{nextAssessment.title}</Text>
                  <Text style={[styles.body, { color: colours.text }]}>
                    {dueText(nextAssessment.due_date, nextAssessment.due_time)}
                  </Text>
                  <Text style={[styles.small, { color: colours.muted }]}>
                    {nextAssessment.reminder === "none"
                      ? "No reminder"
                      : `Reminder: ${nextAssessment.reminder} before`}
                  </Text>
                </Pressable>
              </View>
            ) : null}

            <View style={styles.section}>
              <View style={styles.spread}>
                <Text style={[styles.heading, { color: colours.text }]}>Today’s tasks</Text>
                <Link href="/tasks" style={[styles.link, { color: colours.link }]}>
                  See all
                </Link>
              </View>

              {todaysTasks.length === 0 ? (
                <Text style={[styles.body, { color: colours.muted }]}>
                  Nothing due today. Enjoy the break!
                </Text>
              ) : (
                todaysTasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    detail={
                      task.completed ? "Done" : task.due_time ? `Due ${formatTime(task.due_time)}` : "Due today"
                    }
                  />
                ))
              )}
            </View>
          </>
        )}
      </ScrollView>

      <AddButton />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 100, 
    gap: 18,
  },
  date: {
    fontSize: 13,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: -12,
  },
  title: {
    fontSize: 26,
    lineHeight: 34,
    fontWeight: "700",
  },
  section: {
    gap: 10,
  },
  heading: {
    fontSize: 16,
    fontWeight: "700",
  },
  body: {
    fontSize: 15,
    lineHeight: 20,
  },
  small: {
    fontSize: 13,
    lineHeight: 18,
  },
  centre: {
    textAlign: "center",
  },
  spread: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  grow: {
    flex: 1,
    gap: 2,
  },
  card: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 14,
    gap: 6,
  },
  empty: {
    alignItems: "center",
    gap: 10,
    padding: 24,
  },
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderRadius: 20,
    padding: 14,
  },
  bannerLabel: {
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  countdown: {
    fontSize: 13,
    fontWeight: "700",
  },
  button: {
    height: 52,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
  },
  link: {
    fontSize: 15,
    fontWeight: "600",
    padding: 10,
    marginRight: -10,
  },
});
