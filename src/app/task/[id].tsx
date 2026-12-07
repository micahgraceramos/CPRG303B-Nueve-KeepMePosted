import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useTasks } from "../../context/TaskContext";
import { useTheme } from "../../context/ThemeContext";
import { reminderLabel } from "../../hooks/useDefaultReminder";
import { dueText } from "../../dates";
import type { Colours } from "../../theme";
import { deletePhoto } from "../../camera/photos";
import PrimaryButton from "../../components/PrimaryButton";
import TaskPhoto from "../../camera/TaskPhoto";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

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

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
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
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: "Task" }} />
      <Pressable style={styles.backBtn} onPress={goBack} accessibilityRole="button" accessibilityLabel="Back">
        <Ionicons name="chevron-back" size={22} color={colours.link} />
      </Pressable>
      
      <Text style={[styles.title, task.completed ? styles.done : null]}>{task.title}</Text>

      <View style={styles.row}>
        <Text style={styles.tag}>{task.course}</Text>
        <Text style={styles.muted}>{capitalise(task.type)}</Text>
      </View>

      <Text style={styles.muted}>Due {dueText(task.due_date, task.due_time)}</Text>
      <Text style={styles.muted}>Reminder: {reminderLabel(task.reminder)}</Text>
      <Text style={styles.status}>{task.completed ? "Completed" : "Not done yet"}</Text>

      {task.description ? <Text style={styles.text}>{task.description}</Text> : null}

      <Text style={styles.label}>Photo</Text>
      {task.photo_path ? (
       <TaskPhoto path={task.photo_path} />
      ) : (
        <View style={styles.empty}>
          <Text style={styles.muted}>Nothing here!</Text>
        </View>
      )}

      <PrimaryButton
          label={task.completed ? "Mark as not complete" : "Mark complete"}
          onPress={markComplete}
          style={styles.topGap}
        />


      <View style={styles.row}>
        <Pressable
          style={styles.secondaryBtn}
          onPress={() => router.push({ pathname: "/task-form", params: { id: task.id } })}
        >
          <Text style={styles.text}>Edit</Text>
        </Pressable>
        <PrimaryButton label="Delete" variant="alert" onPress={confirmDelete} style={styles.flex} />
      </View>
    </ScrollView>
    </SafeAreaView>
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
    label: { fontSize: 13, fontWeight: "700", marginTop: 12, color: c.text },
    empty: { 
      height: 120,
      borderRadius: 16,
      borderWidth: 1,
      borderStyle: "dashed",
      borderColor: c.border,
      backgroundColor: c.surface,
      justifyContent: "center",
      alignItems: "center",
     },
    flex: { flex: 1 },
    topGap: { marginTop: 16 },
    row: { flexDirection: "row", gap: 10, alignItems: "center" },
    secondaryBtn: { 
      flex: 1,
      backgroundColor: c.surface,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 16,
      alignItems: "center",
      justifyContent: "center",
      minHeight: 52,
     },
     safe: { flex: 1, backgroundColor: c.background },
     backBtn: { flexDirection: "row", alignItems: "center", alignSelf: "flex-start", paddingVertical: 4, marginLeft: -6 },
     backText: { color: c.link, fontSize: 16 },
  });
