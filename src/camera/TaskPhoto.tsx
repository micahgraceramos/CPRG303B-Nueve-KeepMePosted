import { useEffect, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { getPhotoUrl } from "./photos";

type Props = {
    path: string; // a supabase storage path, or a local "file:" uri
    style?: StyleProp<ViewStyle>;
};

//Shows a task photo. Gets a temporary link from Supabase first (the bucket is private).
const TaskPhoto = ({ path, style }: Props) => {
    const {colours} = useTheme();
    //undefined = still loading, null = couldn't load
    const [url, setUrl] = useState<string | null | undefined>(undefined);

    useEffect(() => {
        let active = true;
        setUrl(undefined);
        getPhotoUrl(path).then((result) => {
            if (active) setUrl(result);
        });
        return () => {
            active = false;
        };
    }, [path]);

    return (
        <View style={[styles.box, {backgroundColor: colours.surface}, style]}>
            {url === undefined ? (
            <ActivityIndicator />
            ) : url === null ? (
                <Text style={{ color: colours.muted }}> Photo couldn't load.</Text>
            ) : (
                <Image source={{ uri: url }} style={StyleSheet.absoluteFill} />
            )}
        </View>
    );
};

export default TaskPhoto;

const styles = StyleSheet.create({
    box: {
        width: "100%",
        height: 220,
        borderRadius: 16,
        overflow: "hidden",
        justifyContent: "center",
        alignItems: "center",
    },
});