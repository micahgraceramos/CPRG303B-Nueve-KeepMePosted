import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AddButton from "../../components/AddButton";
import Chips from "../../components/Chips";
import TaskRow from "../../components/TaskRow";
import { useTasks } from "../../context/TaskContext";
import type { Task } from "../../context/TaskContext";
import { useTheme } from "../../context/ThemeContext";
import { daysFromToday, dueText } from "../../dates";

//Tasks
const Tasks = () => {
  const { colours } = useTheme();
  const { tasks } = useTasks();
  
  const [filter, setFilter] = useState("All");

  const shown = tasks.filter((task) => {
    if (filter === "To do") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  const groups = [
    {
      title: "Overdue",
      tasks: shown.filter((t) => !t.completed && daysFromToday(t.due_date) < 0),
    },
    {
      title: "This week",
      tasks: shown.filter((t) => daysFromToday(t.due_date) >= 0 && daysFromToday(t.due_date) <= 6),
    },
    {
      title: "Later",
      tasks: shown.filter((t) => daysFromToday(t.due_date) > 6),
    },
    {
      title: "Earlier",
      tasks: shown.filter((t) => t.completed && daysFromToday(t.due_date) < 0),
    },
  ];

  const detail = (task: Task, overdue: boolean) => {
    if (task.completed) return "Done";
    if (overdue) return `Was due ${dueText(task.due_date, task.due_time)}`;
    return dueText(task.due_date, task.due_time);
  };

  return (
    <SafeAreaView edges={["top"]} style={[styles.screen, { backgroundColor: colours.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: colours.text }]}>Tasks</Text>
        <Chips options={["All", "To do", "Completed"]} selected={filter} onSelect={setFilter} />

        {shown.length === 0 ? (
          <View style={styles.empty}>
            <Text style={[styles.emptyTitle, { color: colours.text }]}>Nothing here!</Text>
            <Text style={[styles.emptyBody, { color: colours.muted }]}>
              {tasks.length === 0
                ? "Tap + to add your first task."
                : "No tasks match this filter."}
            </Text>
          </View>
        ) : (
          groups.map((group) =>
            group.tasks.length === 0 ? null : (
              <View key={group.title} style={styles.group}>
                <Text
                  style={[
                    styles.groupLabel,
                    { color: group.title === "Overdue" ? colours.alert : colours.muted },
                  ]}
                >
                  {group.title}
                </Text>
                {group.tasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    detail={detail(task, group.title === "Overdue")}
                    late={group.title === "Overdue"}
                  />
                ))}
              </View>
            )
          )
        )}
      </ScrollView>

      <AddButton />
    </SafeAreaView>
  );
};

export default Tasks;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 100,
    gap: 18,
  },
  title: {
    fontSize: 26,
    lineHeight: 34,
    fontWeight: "700",
  },
  group: {
    gap: 10,
  },
  groupLabel: {
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  empty: {
    alignItems: "center",
    gap: 6,
    paddingTop: 60,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  emptyBody: {
    fontSize: 15,
    textAlign: "center",
  },
});
