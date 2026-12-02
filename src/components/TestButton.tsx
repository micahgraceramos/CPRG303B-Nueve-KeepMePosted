// TEMPORARY — a plain button for the placeholder screens only.
import { Pressable, StyleSheet, Text } from "react-native";
import { useTheme } from "../context/ThemeContext";

type Props = {
  label: string;
  onPress: () => void;
};

const TestButton = ({ label, onPress }: Props) => {
  const { colours } = useTheme();

  return (
    <Pressable onPress={onPress} style={[styles.button, { borderColor: colours.primary }]}>
      <Text style={[styles.text, { color: colours.primary }]}>{label}</Text>
    </Pressable>
  );
};

export default TestButton;

const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 15,
    fontWeight: "600",
  },
});
