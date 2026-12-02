// TEMPORARY — only here so every route in the navigation map opens.
import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../context/ThemeContext";

type Props = {
  title: string;
  owner: string; 
  children?: ReactNode;
};

const Placeholder = ({ title, owner, children }: Props) => {
  const { colours } = useTheme();

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colours.background }]}>
      <View style={styles.body}>
        <Text style={[styles.title, { color: colours.text }]}>{title}</Text>
        <Text style={[styles.owner, { color: colours.muted }]}>Built by: {owner}</Text>
        {children}
      </View>
    </SafeAreaView>
  );
};

export default Placeholder;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  body: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
  },
  owner: {
    fontSize: 15,
    textAlign: "center",
  },
});
