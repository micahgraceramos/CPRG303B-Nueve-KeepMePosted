// TEMPORARY STUB — Accounts & Task Data replaces the inside with Supabase.
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import { addDays, todayKey } from "../dates";

export type TaskType = "task" | "assignment" | "quiz" | "exam";
export type Reminder = "none" | "1 hour" | "2 days" | "1 week";

export type Task = {
  id: string;
  user_id: string;
  title: string;
  description: string;
  course: string;
  type: TaskType;
  due_date: string; 
  due_time: string | null; 
  reminder: Reminder;
  completed: boolean;
  photo_path: string | null; 
  created_at: string;
};

export type NewTask = {
  title: string;
  description: string;
  course: string;
  type: TaskType;
  due_date: string;
  due_time: string | null;
  reminder: Reminder;
  photo_path: string | null;
};

type TaskValue = {
  tasks: Task[];
  loading: boolean;
  addTask: (task: NewTask) => Promise<void>;
  updateTask: (id: string, changes: NewTask) => Promise<void>;
  toggleComplete: (task: Task) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
};

const TaskContext = createContext<TaskValue | undefined>(undefined);

const soonestFirst = (list: Task[]) =>
  [...list].sort((a, b) => {
    const first = `${a.due_date} ${a.due_time ?? "23:59"}`;
    const second = `${b.due_date} ${b.due_time ?? "23:59"}`;
    return first.localeCompare(second);
  });

// TEMPORARY — there is no Task Form yet, so to test Home, Tasks and Upcoming
const USE_TEST_TASKS = false;

const today = todayKey();
const testTask = (
  id: string,
  title: string,
  course: string,
  type: TaskType,
  days: number, 
  time: string | null,
  completed = false
): Task => ({
  id,
  user_id: "test-user",
  title,
  description: "",
  course,
  type,
  due_date: addDays(today, days),
  due_time: time,
  reminder: "2 days",
  completed,
  photo_path: null,
  created_at: today,
});

const TEST_TASKS: Task[] = [
  testTask("1", "PL/SQL quiz 3", "CPRG 307", "quiz", -2, "10:00"),
  testTask("2", "Read Unit 4 Looping structures", "CPRG 307", "task", 0, null),
  testTask("3", "OOP3 in class learning", "CPSY 301", "task", 0, "23:59", true),
  testTask("4", "Submit Mobile App Assignment 2", "CPRG 303B", "assignment", 1, "23:59"),
  testTask("5", "Practice Java SearchingSorting", "CPRG 304", "task", 3, null),
  testTask("6", "Java final exam", "CPRG 304", "exam", 12, "09:00"),
];

type Props = {
  children: ReactNode;
};

const TaskProvider = ({ children }: Props) => {
  const [tasks, setTasks] = useState<Task[]>(USE_TEST_TASKS ? soonestFirst(TEST_TASKS) : []);
  const [loading] = useState(false);

  const addTask = async (task: NewTask) => {
    const row: Task = {
      ...task,
      id: String(Date.now()),
      user_id: "test-user",
      completed: false,
      created_at: new Date().toISOString(),
    };
    setTasks(soonestFirst([...tasks, row]));
  };

  const updateTask = async (id: string, changes: NewTask) => {
    setTasks(soonestFirst(tasks.map((t) => (t.id === id ? { ...t, ...changes } : t))));
  };

  const toggleComplete = async (task: Task) => {
    setTasks(tasks.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = async (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <TaskContext.Provider
      value={{ tasks, loading, addTask, updateTask, toggleComplete, deleteTask }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = (): TaskValue => {
  const value = useContext(TaskContext);
  if (value === undefined) {
    throw new Error("useTasks was called outside a TaskProvider.");
  }
  return value;
};

export default TaskProvider;
