import { Ionicons } from "@expo/vector-icons";
import { forwardRef, useState } from "react";
import type { ComponentRef } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import type { TextInputProps } from "react-native";
import { useTheme } from "../context/ThemeContext";

type Props = TextInputProps & {
  label: string;
  error?: string;
  hint?: string;
};

const Field = forwardRef<ComponentRef<typeof TextInput>, Props>(
  (
    { label, error, hint, multiline, style, onFocus, onBlur, ...inputProps },
    ref,
  ) => {
    const { colours } = useTheme();
    const [focused, setFocused] = useState(false);

    const borderColour = error
      ? colours.alert
      : focused
        ? colours.primary
        : colours.inputBorder;

    return (
      <View style={styles.wrapper}>
        <Text style={[styles.label, { color: colours.text }]}>{label}</Text>

        <TextInput
          ref={ref}
          accessibilityLabel={label}
          placeholderTextColor={colours.muted}
          multiline={multiline}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={[
            styles.input,
            multiline && styles.multiline,
            {
              color: colours.text,
              backgroundColor: error
                ? colours.alertBackground
                : colours.surface,
              borderColor: borderColour,
            },
            style,
          ]}
          {...inputProps}
        />

        {error ? (
          <View style={styles.messageRow} accessibilityLiveRegion="polite">
            <Ionicons
              name="alert-circle-outline"
              size={14}
              color={colours.alert}
            />
            <Text style={[styles.message, { color: colours.alert }]}>
              {error}
            </Text>
          </View>
        ) : hint ? (
          <Text style={[styles.message, { color: colours.muted }]}>{hint}</Text>
        ) : null}
      </View>
    );
  },
);

Field.displayName = "Field";

export default Field;

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
  },
  input: {
    minHeight: 48,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 16,
  },
  multiline: {
    minHeight: 96,
    paddingTop: 12,
    textAlignVertical: "top",
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  message: {
    fontSize: 12,
    flexShrink: 1,
  },
});
