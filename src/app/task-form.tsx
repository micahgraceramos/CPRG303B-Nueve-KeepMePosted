import { router, useLocalSearchParams, Stack } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View,
} from "react-native";
import { Control, Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { REMINDERS, TASK_TYPES, taskSchema, TaskFormValues } from "../schema/taskSchema";
import { NewTask, Reminder, useTasks } from "../context/TaskContext";
import { useTheme } from "../context/ThemeContext";
import useStoredState, { STORAGE_KEYS } from "../hooks/useStoredState";
import { todayKey } from "../dates";
import type { Colours } from "../theme";
import { deletePhoto, keepPhoto } from "../camera/photos";
import CameraModal from "../camera/CameraModal";

//One screen for both add and edit
// /task-form is for new task
// /task-form?id-123 for editing task 123
const TaskForm = () => {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { tasks, addTask, updateTask } = useTasks();
  const { colours } = useTheme();
  const styles = makeStyles(colours);
  const existing = id ? tasks.find((t) => String(t.id) === id) : undefined;
  const [cameraOpen, setCameraOpen] = useState(false);

  // The default reminder the student picked in Settings
  const [ defaultReminder, , reminderLoaded ] = useStoredState<Reminder> (
    STORAGE_KEYS.defaultReminder, "2 days", REMINDERS
  );

  const { control, handleSubmit, setValue, watch, formState: { errors, isSubmitting },
  } = useForm<TaskFormValues>({
  resolver: zodResolver(taskSchema),
  // Edit mode: start with the task's values. Add mode: sensible defaults
  defaultValues: {
    title: existing?.title ?? "",
    description: existing?.description ?? "",
    course: existing?.course ?? "",
    type: existing?.type ?? "task",
    due_date: existing?.due_date ?? todayKey(),
    due_time: existing?.due_time ?? "",
    reminder: existing?.reminder ?? "2 days",
    photo_path: existing?.photo_path ?? null,
  },
});

  // The saved setting loads a moment after the screen opens,
  // so put it in the form once it's ready (this is applicable for new tasks only).
  useEffect(() => {
    if (reminderLoaded && !existing) {
      setValue("reminder", defaultReminder);
    }
    //eslint-disable-next-line react-hooks/exhaustive deps
  }, [reminderLoaded]);

  const photoPath = watch("photo_path");

  if (id && !existing) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Task not found.</Text>
      </View>
    );
  }

  //Only runs if the Zod rules pass
  const onSubmit = async (values: TaskFormValues) => {
    try {
      let finalPhoto = values.photo_path;

      // If it's a new photo, move it out of the temporary camera folder so it won't be lost.
      if (finalPhoto && finalPhoto !== existing?.photo_path) {
        finalPhoto = await keepPhoto(finalPhoto);
      }

      const newTask: NewTask = {
        ...values,
        due_time: values.due_time === "" ? null : values.due_time, // empty -> no time
        photo_path: finalPhoto,
      };

      if (existing) {
        await updateTask(existing.id, newTask);
      } else {
        await addTask(newTask);
      }

      //Old photo is replaced or removed? Delete the old file (only after saving worked).
      if (existing?.photo_path && existing.photo_path !== finalPhoto) {
        await deletePhoto(existing.photo_path);
      }

      router.back();
    } catch {
      Alert.alert("Couldn't save", "Something went wrong saving your task. Please try again.");
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      >
        <Stack.Screen options={{ title: existing ? "Edit task" : "New task" }} />

        <Field control={control} name="title" label="Title" placeholder="e.g. Submit Assignment Mobile Dev" error={errors.title?.message} />
        <Field control={control} name="course" label="Course" placeholder="e.g. CPRG303B" error={errors.course?.message} />
        <Choices control={control} name="type" label="Type" options={TASK_TYPES} />
        <Field control={control} name="due_date" label="Due Date" placeholder="YYYY-MM-DD" error={errors.due_date?.message} />
        <Field control={control} name="due_time" label="Due Time (optional)" placeholder="HH:MM, e.g. 23:59" error={errors.due_time?.message} />
        <Choices control={control} name="reminder" label="Remind me" options={REMINDERS} />
        <Field control={control} name="description" label="Description (optional)" placeholder="Anything you want to remember?" multiline error={errors.description?.message} />

        <Text style={styles.label}>Photo (optional)</Text>
        {photoPath ? (
          <View>
            <Image source={{ uri: photoPath }} style={styles.photo} />
            <View style={styles.row}>
              <Pressable style={styles.smallBtn} onPress={() => setCameraOpen(true)}>
                <Text style={styles.text}>Retake</Text>
              </Pressable>
              <Pressable style={styles.smallBtn} onPress={() => setValue("photo_path", null)}>
                <Text style={styles.alertText}>Remove</Text>
              </Pressable>
            </View>
          </View>
        ) : (
            <Pressable style={styles.smallBtn} onPress={() => setCameraOpen(true)}>
              <Text style={styles.text}>Add photo</Text>
            </Pressable>
        )}

        <Pressable
          style={[styles.saveBtn, isSubmitting ? styles.saveBtnDisabled : null]}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
          >
            <Text style={styles.saveText}>{existing ? "Save changes" : "Add task"}</Text>
          </Pressable>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.cancel}>Cancel</Text>
          </Pressable>

          <CameraModal
            visible={cameraOpen}
            onClose={() => setCameraOpen(false)}
            onPhoto={(uri) => setValue("photo_path", uri, { shouldDirty: true })}
          /> 
    </ScrollView>
  );
};

export default TaskForm;

// ---- The following are small helpers that are used only by this form ----

// Text field (title, course, dates, description)
type FieldProps = {
  control: Control<TaskFormValues>;
  name: "title" | "course" | "due_date" | "due_time" | "description";
  label: string;
  placeholder?: string;
  multiline?: boolean;
  error?: string;
};

const Field = ({ control, name, label, placeholder, multiline, error }: FieldProps) => {
  const { colours } = useTheme();
  const styles = makeStyles(colours);
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <Controller
        control={control}
        name={name}
        render={({ field: { value, onChange, onBlur } }) => (
          <TextInput 
            style={[ styles.input, multiline ? styles.multiline : null, error ? styles.inputError : null ]}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder={placeholder}
            placeholderTextColor={colours.muted}
            multiline={multiline}
          />
        )}
      />
      {error ? <Text style={styles.alertText}>{error}</Text> : null}
    </View>
  );
};

//Row of tappable options (tap, reminder)
type ChoicesProps = {
  control: Control<TaskFormValues>;
  name: "type" | "reminder";
  label: string;
  options: readonly string[];
};


const Choices = ({ control, name, label, options }: ChoicesProps) => {
  const { colours } = useTheme();
  const styles = makeStyles(colours);
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <Controller
        control={control}
        name={name}
        render={({ field: { value, onChange } }) => (
          <View style={styles.chipRow}>
            {options.map((option) => {
              const selected = value === option;
              return (
                <Pressable
                  key={option}
                  style={[styles.chip, selected ? styles.chipSelected : null]}
                  onPress={() => onChange(option)}
                >
                  <Text style={selected ? styles.chipTextSelected : styles.text}>{option}</Text>
                </Pressable>
              );
            })}
    </View>
  )}
  />
  </View>
  );
};

// Styles use the theme colours, so light and dark mode both work
const makeStyles = (c: Colours) =>
  StyleSheet.create({
    screen: { backgroundColor: c.background },
    container: { padding: 20, gap: 4 },
    center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: c.background },
    text: { color: c.text },
    alertText: { color: c.alert, marginTop: 4 },
    field: { marginBottom: 12 },
    label: { fontWeight: "600", marginBottom: 4, color: c.muted },
    input: { 
      backgroundColor: c.surface,
      color: c.text,
      borderWidth: 1,
      borderColor: c.inputBorder,
      borderRadius: 8,
      padding: 10,
      fontSize: 16,
     },
    multiline: { minHeight: 80, textAlignVertical: "top" },
    inputError: { borderColor: c.alert },
    chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
    chip: { 
      backgroundColor: c.surface,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 16,
      paddingVertical: 6,
      paddingHorizontal: 12,
     },
    chipSelected: { backgroundColor: c.primaryTint, borderColor: c.primary },
    chipTextSelected: { color: c.primaryDark, fontWeight: "600" },
    photo: { width: "100%", height: 200, borderRadius: 8, marginBottom: 8 },
    row: { flexDirection: "row", gap: 8 },
    smallBtn: { 
      backgroundColor: c.surface,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 8,
      padding: 10,
      alignSelf: "flex-start",
     },
    saveBtn: { backgroundColor: c.primary, padding: 14, borderRadius: 8, alignItems: "center", marginTop: 20 },
    saveBtnDisabled: { backgroundColor: c.primaryDisabled },
    saveText: { color: c.onPrimary, fontWeight: "600", fontSize: 16 },
    cancel: { textAlign: "center", padding: 12, color: c.link },
  })