import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { useTheme } from "../context/ThemeContext";

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: "primary" | "alert";
  style?: StyleProp<ViewStyle>;
};

const PrimaryButton = ({
  label,
  onPress,
  disabled = false,
  loading = false,
  variant = "primary",
  style,
}: Props) => {
  const { colours } = useTheme();
  const inactive = disabled || loading;
  const isAlert = variant === "alert";

  const background = isAlert
    ? "transparent"
    : inactive
      ? colours.primaryDisabled
      : colours.primary;
  const textColour = isAlert ? colours.alert : colours.onPrimary;

  return (
    <Pressable
      onPress={onPress}
      disabled={inactive}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: inactive, busy: loading }}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: background,
          borderColor: isAlert ? colours.alert : background,
          opacity: pressed ? 0.85 : isAlert && inactive ? 0.5 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColour} />
      ) : (
        <Text style={[styles.text, { color: textColour }]}>{label}</Text>
      )}
    </Pressable>
  );
};

export default PrimaryButton;

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 16,
    fontWeight: "700",
  },
});
