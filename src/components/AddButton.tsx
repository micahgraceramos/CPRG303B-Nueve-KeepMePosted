import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";

const AddButton = () => {
  const { colours } = useTheme();

  return (
    <Pressable
      onPress={() => router.push("/task-form")}
      style={[styles.button, { backgroundColor: colours.primary }]}
    >
      <Ionicons name="add" size={30} color={colours.onPrimary} />
    </Pressable>
  );
};

export default AddButton;

const styles = StyleSheet.create({
  button: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
});
