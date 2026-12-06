import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useTasks } from "../../context/TaskContext";
import { useTheme } from "../../context/ThemeContext";
import { dueText } from "../../dates";
import type { Colours } from "../../theme";
import { deletePhoto } from "../../camera/photos";

const TaskDetail = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, toggleComplete, deleteTask } = useTasks();
  const { colours } = useTheme();
  const styles = makeStyles(colours);
  const task = tasks.find((t) => String(t.id) === id);

  if (!task) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Task not found.</Text>
      </View>
    );
  }
  
  const markComplete = async () => {
    try {
      await toggleComplete(task);
    } catch {
      Alert.alert("Couldn't update", "Please try again.");
    }
  };

  const confirmDelete = () => {
    Alert.alert("Delete task?", `"${task.title}" will be removed for good.`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async() => {
          try {
            await deleteTask(task.id);
            await deletePhoto(task.photo_path); // only after the task is really gone
            router.back();
          } catch {
            Alert.alert("Couldn't delete", "Please try again.");
          }
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: "Task" }} />
      <Text style={[styles.title, task.completed ? styles.done : null]}>{task.title}</Text>

      <View style={styles.row}>
        <Text style={styles.tag}>{task.course}</Text>
        <Text style={styles.muted}>{task.type}</Text>
      </View>

      <Text style={styles.muted}>Due {dueText(task.due_date, task.due_time)}</Text>
      <Text style={styles.muted}>Reminder {task.reminder}</Text>
      <Text style={styles.status}>{task.completed ? "Completed" : "Not done yet"}</Text>

      {task.description ? <Text style={styles.text}>{task.description}</Text> : null}

      <Text style={styles.label}>Photo</Text>
      {task.photo_path ? (
       <Image source={{ uri: task.photo_path }} style={styles.photo} />
      ) : (
        <View style={styles.empty}>
          <Text style={styles.muted}>Nothing here!</Text>
        </View>
      )}

      <Pressable style={styles.primaryBtn} onPress={markComplete}>
        <Text style={styles.primaryText}>
          {task.completed ? "Mark as not complete" : "Mark complete"}
        </Text>
      </Pressable>

      <View style={styles.row}>
        <Pressable
          style={styles.secondaryBtn}
          onPress={() => router.push({ pathname: "/task-form", params: { id: task.id } })}
        >
          <Text style={styles.text}>Edit</Text>
        </Pressable>
        <Pressable style={[styles.secondaryBtn, styles.deleteBtn]} onPress={confirmDelete}>
          <Text style={styles.deleteText}>Delete</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

export default TaskDetail;

// Styles use the theme colours, so the light and dark mode both work
const makeStyles = (c: Colours) =>
  StyleSheet.create({
    screen: { backgroundColor: c.background },
    container: { padding: 20, gap: 8 },
    center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: c.background },
    text: { color: c.text, fontSize: 15 },
    muted: { color: c.muted, fontSize: 15 },
    title: { fontSize: 24, fontWeight: "700", color: c.text },
    done: { textDecorationLine: "line-through", color: c.muted },
    tag: { 
      backgroundColor: c.tagBackground,
      color: c.tagText,
      paddingVertical: 2,
      paddingHorizontal: 8,
      borderRadius: 6,
      overflow: "hidden",
      fontWeight: "600",
     },
    status: { fontWeight: "600", color: c.text },
    label: { fontWeight: "600", marginTop: 12, color: c.muted },
    photo: { width: "100%", height: 220, borderRadius: 8 },
    empty: { 
      height: 120,
      borderRadius: 8,
      borderWidth: 1,
      borderStyle: "dashed",
      borderColor: c.border,
      backgroundColor: c.surface,
      justifyContent: "center",
      alignItems: "center",
     },
    primaryBtn: { backgroundColor: c.primary, padding: 14, borderRadius: 8, alignItems: "center", marginTop: 16 },
    primaryText: { color: c.onPrimary, fontWeight: "600" },
    row: { flexDirection: "row", gap: 10, alignItems: "center" },
    secondaryBtn: { 
      flex: 1,
      backgroundColor: c.surface,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 8,
      padding: 12,
      alignItems: "center",
     },
    deleteBtn: { backgroundColor: c.alertBackground, borderColor: c.alertBorder },
    deleteText: { color: c.alert, fontWeight: "600" },
  });
