import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

// Keys we save on the phone
export const STORAGE_KEYS = {
  theme: "keepmeposted:theme",
  defaultReminder: "keepmeposted:defaultReminder",
} as const;

/**
 * Like useState, but the value is also saved on the phone with AsyncStorage,
 * so it is still there after the app is closed.
 */
export const useStoredState = <T extends string>(
  key: string,
  fallback: T,
  allowed?: readonly T[],
) => {
  const [value, setValue] = useState<T>(fallback);
  const [loaded, setLoaded] = useState(false);
  // Read the saved value once, when the screen or provider first opens.
  useEffect(() => {
    let active = true;

    const read = async () => {
      try {
        const saved = await AsyncStorage.getItem(key);
        const isAllowed = allowed
          ? allowed.includes(saved as T)
          : saved !== null;
        if (active && saved !== null && isAllowed) {
          setValue(saved as T);
        }
      } catch (error) {
        console.warn(`Could not read ${key}`, error);
      } finally {
        if (active) setLoaded(true);
      }
    };

    read();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const setStoredValue = (next: T) => {
    setValue(next);
    AsyncStorage.setItem(key, next).catch((error) => {
      console.warn(`Could not save ${key}`, error);
    });
  };

  return [value, setStoredValue, loaded] as const;
};

export default useStoredState;
