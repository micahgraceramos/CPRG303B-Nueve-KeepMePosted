import { z } from "zod";

// These lists must match TaskType and Reminder in context/TaskContext
export const TASK_TYPES = ["task", "assignment", "quiz", "exam"] as const;
export const REMINDERS = ["none", "1 hour", "2 days", "1 week"] as const;

//True only for real calendar dates, (ex. 2026-02-31 is rejected)
const isRealDate = (value: string) => {
    const d = new Date(value + "T00:00:00Z");
    return !isNaN(d.getTime()) && d.toISOString().slice( 0, 10 ) === value;
};

//The rules for the Task Form. Field names match NewTask in TaskContext (and the columns in supabase.sql), 
// so the values can go straight to addTask/updateTask.
export const taskSchema = z.object({
    title: z.string().trim().min(1, "What is your task's title?").max(60, "Keep the title under 60 characters"),
    description: z.string().max(500, "Description can be up to 500 characters"),
    course: z.string().trim().min(1, "Which course is this for?"),
    type: z.enum(TASK_TYPES),
    due_date: z
        .string()
        .trim()
        .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the format YYY-MM-DD")
        .refine(isRealDate, "That date doesn't exist."),
    //Empty means no time. Otherwise 24-hour in "HH:MM" format, eg "09:00" or "23:59"
    due_time: z
        .string()
        .trim()
        .regex(/^$|^([01]\d|2[0-3]):[0-5]\d$/, "Use 24-hour HH:MM, or leave it empty"),
    reminder: z.enum(REMINDERS),
    photo_path: z.string().nullable(), //null means no photo
});

export type TaskFormValues = z.infer<typeof taskSchema>;