import type { Reminder } from "../context/TaskContext";
import { STORAGE_KEYS, useStoredState } from "./useStoredState";

export const REMINDERS: readonly Reminder[] = [
  "1 hour",
  "2 days",
  "1 week",
  "none",
];

export const reminderLabel = (reminder: Reminder) =>
  reminder === "none" ? "None" : reminder;

export const useDefaultReminder = () =>
  useStoredState<Reminder>(STORAGE_KEYS.defaultReminder, "1 hour", REMINDERS);

export default useDefaultReminder;
