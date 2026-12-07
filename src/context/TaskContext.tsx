import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import type { ReactNode } from "react";

import { supabase } from "../supabase";
import { useAuth } from "./AuthContext";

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

const TaskContext = createContext<TaskValue | undefined>(
  undefined
);

const soonestFirst = (list: Task[]) =>
  [...list].sort((a, b) => {
    const first = `${a.due_date} ${a.due_time ?? "23:59"}`;
    const second = `${b.due_date} ${b.due_time ?? "23:59"}`;

    return first.localeCompare(second);
  });

type Props = {
  children: ReactNode;
};

const TaskProvider = ({ children }: Props) => {
  const { user } = useAuth();
  const userId = user?.id;

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  // Load tasks whenever the current user changes.
  useEffect(() => {
    let active = true;

    setTasks([]);

    if (!userId) {
      setLoading(false);
      return;
    }

    const loadTasks = async () => {
      setLoading(true);

      try {
        const { data, error } = await supabase
          .from("tasks")
          .select("*")
          .eq("user_id", userId);

        if (error) {
          throw error;
        }

        if (active) {
          setTasks(soonestFirst(data ?? []));
        }
      } catch (error) {
        console.error("Unable to load tasks:", error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadTasks();

    return () => {
      active = false;
    };
  }, [userId]);

  // Add a new task.
  const addTask = async (task: NewTask) => {
    if (!userId) {
      throw new Error("You must be signed in.");
    }

    const { data, error } = await supabase
      .from("tasks")
      .insert({
        ...task,
        user_id: userId,
        completed: false,
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    setTasks((previous) =>
      soonestFirst([...previous, data])
    );
  };

  // Update an existing task.
  const updateTask = async (
    id: string,
    changes: NewTask
  ) => {
    if (!userId) {
      throw new Error("You must be signed in.");
    }

    const { data, error } = await supabase
      .from("tasks")
      .update(changes)
      .eq("id", id)
      .eq("user_id", userId)
      .select()
      .single();

    if (error) {
      throw error;
    }

    setTasks((previous) =>
      soonestFirst(
        previous.map((task) =>
          task.id === id ? data : task
        )
      )
    );
  };

  // Mark a task complete or incomplete.
  const toggleComplete = async (task: Task) => {
    if (!userId) {
      throw new Error("You must be signed in.");
    }

    const { data, error } = await supabase
      .from("tasks")
      .update({
        completed: !task.completed,
      })
      .eq("id", task.id)
      .eq("user_id", userId)
      .select()
      .single();

    if (error) {
      throw error;
    }

    setTasks((previous) =>
      previous.map((item) =>
        item.id === task.id ? data : item
      )
    );
  };

  // Delete a task.
  const deleteTask = async (id: string) => {
    if (!userId) {
      throw new Error("You must be signed in.");
    }

    const { error } = await supabase
      .from("tasks")
      .delete()
      .eq("id", id)
      .eq("user_id", userId);

    if (error) {
      throw error;
    }

    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  };

  return (
    <TaskContext.Provider
      value={{
        tasks: userId
          ? tasks.filter((task) => task.user_id === userId)
          : [],
        loading,
        addTask,
        updateTask,
        toggleComplete,
        deleteTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = (): TaskValue => {
  const value = useContext(TaskContext);

  if (value === undefined) {
    throw new Error(
      "useTasks was called outside a TaskProvider."
    );
  }

  return value;
};

export default TaskProvider;