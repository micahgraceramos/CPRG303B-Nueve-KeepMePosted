import { useRef, useEffect, useState } from "react";
import { Alert, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { CameraView } from "expo-camera";
import Gate from "./Gate";

type Props = {
    visible: boolean;
    onClose: () => void;
    onPhoto: (uri: string) => void; // gives back the Temporary photo uri
};

//Full-screen camera. Gate handles the permission part.
const CameraModal = ({ visible, onClose, onPhoto }: Props) => {
    const cameraRef = useRef<CameraView>(null);
    const [ready, setReady] = useState(false);

    //Start "not ready" again each time the camera closes
    useEffect(() => {
        if (!visible) setReady(false);
    }, [visible]);

    const takePhoto = async () => {
        try {
            const photo = await cameraRef.current?.takePictureAsync({ quality: 0.5 });
            if (photo) {
                onPhoto(photo.uri);
                onClose();
            }
        } catch {
            Alert.alert("Oops", "Couldn't take the photo. Please try again.");
        }
    };

    return (
        <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
            <Gate onCancel={onClose}>
                <View style={styles.container}>
                    <CameraView ref={cameraRef} style={styles.camera} facing="back" onCameraReady={() => setReady(true)} />
                    <View style={styles.bar}>
                        <Pressable onPress={onClose}>
                            <Text style={styles.barText}>Cancel</Text>
                        </Pressable>
                        <Pressable style={[styles.shutter, !ready ? { opacity: 0.4 } : null]} onPress={takePhoto} disabled={!ready} />
                        <View style={{ width: 60 }} /> 
                    </View>
                </View>
            </Gate>
        </Modal>
    );
};

export default CameraModal;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "black" },
    camera: { flex: 1 },
    bar: {
        position: "absolute",
        bottom: 40,
        left: 0,
        right: 0,
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
    },
    barText: { color: "white", fontSize: 16, width: 60 },
    shutter: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: "white",
        borderWidth: 4,
        borderColor: "#ccc",
    },
});