import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../context/ThemeContext";

type Props = {
  options: string[];
  selected: string;
  onSelect: (option: string) => void;
};


const Chips = ({ options, selected, onSelect }: Props) => {
  const { colours } = useTheme();

  return (
    <View style={styles.row}>
      {options.map((option) => {
        const picked = option === selected;
        return (
          <Pressable
            key={option}
            onPress={() => onSelect(option)}
            style={[
              styles.chip,
              {
                backgroundColor: picked ? colours.primaryTint : colours.surface,
                borderColor: picked ? colours.primary : colours.border,
              },
            ]}
          >
            <Text
              style={[styles.text, { color: picked ? colours.primaryDark : colours.muted }]}
            >
              {option}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

export default Chips;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  text: {
    fontSize: 14,
    fontWeight: "600",
  },
});
