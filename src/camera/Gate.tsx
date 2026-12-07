import { ReactNode, useEffect } from "react";
import { ActivityIndicator, AppState, Linking, Pressable, StyleSheet, Text, View, } from "react-native";
import { useCameraPermissions } from "expo-camera";
import { useTheme } from "../context/ThemeContext";
import type { Colours } from "../theme";

type Props = {
    children: ReactNode; //what to show once the camera is allowed
    onCancel: () => void; //when user chose not to use the camera
};

// Gate = only lets the camera (the children) through if permission is granted
const Gate = ({ children, onCancel }: Props) => {
    const [permission, requestPermission, getPermission] = useCameraPermissions();
    const { colours } = useTheme();
    const styles = makeStyles(colours);

    //If student goes to settings and turns the camera on, check again when they come back to the app.
    useEffect(() => {
        const sub = AppState.addEventListener("change", (state) => {
            if (state === "active") getPermission();
        });
        return () => sub.remove();
    }, [getPermission]);

    //1. Still checking, shows a spinner
    if (!permission) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    //2. Allowed: show the camera
    if (permission.granted) {
        return <>{children}</>;
    }

    //3. Not asked yet, or said no but we're allowed to ask again
    if (permission.canAskAgain) {
        const saidNoBefore = permission.status === "denied";
        return (
            <View style={styles.center}>
                <Text style={styles.title}>Add a photo to your task?</Text>
                <Text style={styles.text}>
                    {saidNoBefore
                        ? "You said no last time, and that's ok! The camera is only used to attach photos, like a picture of the assignment sheet."
                        : "We use the camera only so you can take a photo of your assignment sheet or notes."
                    }
                </Text>
                <Pressable style={styles.button} onPress={() => requestPermission()}>
                    <Text style={styles.buttonText}>Allow Camera</Text>
                </Pressable>
                <Pressable onPress={onCancel}>
                    <Text style={styles.link}>Not now</Text>
                </Pressable>
            </View>
        );
    }

    //4. Said no, and the phone won't let us ask again. Can only be fixed through the phone's settings
    return (
        <View style={styles.center}>
            <Text style={styles.title}>Camera is turned off</Text>
            <Text style={styles.text}>
                To take photos, turn on the Camera for this app in your phone's Settings. You can still save the task without a photo.
            </Text>
            <Pressable style={styles.button} onPress={() => Linking.openSettings()}>
                <Text style={styles.buttonText}>Open Settings</Text>
            </Pressable>
            <Pressable onPress={onCancel}>
                <Text style={styles.link}>Continue without photo</Text>
            </Pressable>
        </View>
    );
};

export default Gate;

// Styles use the theme colours, so light and dark mode both work
const makeStyles = (c: Colours) =>
  StyleSheet.create({
    center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24, gap: 12, backgroundColor: c.background },
    text: { fontSize: 15, textAlign: "center", color: c.muted },
    title: { fontSize: 20, fontWeight: "600", textAlign: "center", color: c.text },
    button: { backgroundColor: c.primary, paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
    buttonText: { color: c.onPrimary, fontWeight: "600" },
    link: { color: c.link, padding: 8 },
  })