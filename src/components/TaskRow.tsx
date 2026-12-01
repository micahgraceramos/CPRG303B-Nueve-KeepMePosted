import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTasks } from "../context/TaskContext";
import type { Task } from "../context/TaskContext";
import { useTheme } from "../context/ThemeContext";
import CourseTag from "./CourseTag";

type Props = {
  task: Task;
  detail: string; 
  late?: boolean; 
};

const TaskRow = ({ task, detail, late = false }: Props) => {
  const { colours } = useTheme();
  const { toggleComplete } = useTasks();

  return (
    <Pressable
      onPress={() => router.push(`/task/${task.id}`)}
      style={[styles.row, { backgroundColor: colours.surface, borderColor: colours.border }]}
    >
      <Pressable
        onPress={() => toggleComplete(task)}
        hitSlop={10}
        style={[
          styles.checkbox,
          task.completed
            ? { backgroundColor: colours.primary, borderColor: colours.primary }
            : { borderColor: colours.inputBorder },
        ]}
      >
        {task.completed ? <Ionicons name="checkmark" size={16} color={colours.onPrimary} /> : null}
      </Pressable>

      <View style={styles.body}>
        <Text
          numberOfLines={2}
          style={[
            styles.title,
            { color: task.completed ? colours.muted : colours.text },
            task.completed && styles.done,
          ]}
        >
          {task.title}
        </Text>
        <View style={styles.meta}>
          <CourseTag course={task.course} />
          <Text style={[styles.detail, { color: late ? colours.alert : colours.muted }]}>
            {detail}
          </Text>
          {task.type !== "task" ? (
            <View style={[styles.badge, { borderColor: colours.border }]}>
              <Text style={[styles.badgeText, { color: colours.muted }]}>
                {task.type[0].toUpperCase() + task.type.slice(1)}
              </Text>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
};

export default TaskRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 64,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 7,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    flex: 1,
    gap: 6,
  },
  title: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: "500",
  },
  done: {
    textDecorationLine: "line-through",
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  detail: {
    fontSize: 13,
  },
  badge: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "500",
  },
});
