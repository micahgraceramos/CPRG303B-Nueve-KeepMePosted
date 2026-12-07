import * as FileSystem from "expo-file-system/legacy";

const PHOTO_DIR = FileSystem.documentDirectory + "photos/";

// The camera saves pictures in a temporary cache folder that the phone can clear.
// keepPhoto copies the picture into the app's own folder so it stays,
// and returns the new (permanent) uri to save on the task.

export async function keepPhoto(tempUri: string): Promise<string> {
    const folder = await FileSystem.getInfoAsync(PHOTO_DIR);
    if (!folder.exists) {
        await FileSystem.makeDirectoryAsync(PHOTO_DIR, {intermediates: true});
    }

    const newUri = PHOTO_DIR + `task-${Date.now()}.jpg`;
    await FileSystem.copyAsync({ from: tempUri, to: newUri });
    return newUri;
}

// Removes a saved photo (used when a task is deleted or its photo is replaced)
export async function deletePhoto(uri?: string | null): Promise<void> {
    if (!uri) return;
    await FileSystem.deleteAsync(uri, { idempotent: true }); //no error if already gone/deleted
}