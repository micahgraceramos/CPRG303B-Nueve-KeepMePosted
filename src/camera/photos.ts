import { File } from "expo-file-system";
import { supabase } from "../supabase";

const BUCKET = "task-photos";

// Uploads a photo from the camera to Supabase Storage and returns its path
// eg "a1b2c3.../1765000000.jpg". That path is what we save in photo_path.
// The first folder MUST be the student's user id, or the storage policy refuses it.

export async function keepPhoto(localUri: string): Promise<string> {
    const { data } = await supabase.auth.getSession();
    const userId = data.session?.user.id;
    if (!userId) {
        throw new Error("You need to be signed in to save a photo.")
    }

    const path = `${userId}/${Date.now()}.jpg`;
    const bytes = await new File(localUri).bytes(); // reads the photo file

    const { error } = await supabase.storage
        .from(BUCKET)
        .upload(path, bytes, { contentType: "image/jpeg" });
    if (error) throw error;

    return path;
}

// Removes a photo from Supabase Storage (when a task is deleted or its photo is replaced).
// It never throws: the task is already saved/deleted, so a leftover file is not worth an error.

export async function deletePhoto(path?: string | null): Promise<void> {
    if (!path) return;
    const { error } = await supabase.storage.from(BUCKET).remove([path]);
    if (error) console.warn("Could not delete photo", error.message);
}

// The bucket is private, so to SHOW a phto we ask Supabase for a link that works for 1 hour. 
// A photo that was just taken and not uploaded yet is still a local "file:" uri, so use it as is.
export async function getPhotoUrl(path: string): Promise<string | null> {
    if (path.startsWith("file:")) return path;

    const { data, error } = await supabase.storage.from(BUCKET).createSignedUrl(path, 60 * 60);
    if (error) {
        console.warn("Could not load photo", error.message);
        return null;
    }
    return data.signedUrl;
}
