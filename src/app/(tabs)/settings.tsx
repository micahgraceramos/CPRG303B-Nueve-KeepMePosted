import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { ReactNode } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Chips from "../../components/Chips";
import PrimaryButton from "../../components/PrimaryButton";
import { useAuth } from "../../context/AuthContext";
import type { Reminder } from "../../context/TaskContext";
import { useTheme } from "../../context/ThemeContext";
import {
  REMINDERS,
  reminderLabel,
  useDefaultReminder,
} from "../../hooks/useDefaultReminder";
import type { Theme } from "../../theme";

const THEME_LABELS: Record<Theme, string> = { light: "Light", dark: "Dark" };

const Settings = () => {
  const { colours, theme, setTheme } = useTheme();
  const { session, signOut } = useAuth();
  const [defaultReminder, setDefaultReminder] = useDefaultReminder();

  const email = session?.user.email ?? "";

  const pickTheme = (label: string) => {
    setTheme(label === THEME_LABELS.dark ? "dark" : "light");
  };

  const pickReminder = (label: string) => {
    const reminder = REMINDERS.find((value) => reminderLabel(value) === label);
    if (reminder) setDefaultReminder(reminder as Reminder);
  };

  return (
    <SafeAreaView
      edges={["top"]}
      style={[styles.screen, { backgroundColor: colours.background }]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: colours.text }]}>Settings</Text>

        <Section label="Appearance">
          <Text style={[styles.cardTitle, { color: colours.text }]}>Theme</Text>
          <Chips
            options={[THEME_LABELS.light, THEME_LABELS.dark]}
            selected={THEME_LABELS[theme]}
            onSelect={pickTheme}
          />
        </Section>

        <Section label="Reminders">
          <Text style={[styles.cardTitle, { color: colours.text }]}>
            Default reminder
          </Text>
          <Chips
            options={REMINDERS.map(reminderLabel)}
            selected={reminderLabel(defaultReminder)}
            onSelect={pickReminder}
          />
          <View style={[styles.divider, { backgroundColor: colours.border }]} />
          <Text style={[styles.helper, { color: colours.muted }]}>
            Every new task starts with this reminder. You’ll see it under “Due
            soon” on Home when it’s time.
          </Text>
        </Section>

        <Section label="Account">
          <View style={styles.accountRow}>
            <Text
              style={[styles.body, styles.noShrink, { color: colours.text }]}
            >
              Signed in as
            </Text>
            <Text
              numberOfLines={1}
              style={[styles.body, styles.email, { color: colours.muted }]}
            >
              {email}
            </Text>
          </View>
        </Section>

        <PrimaryButton label="Sign out" variant="alert" onPress={signOut} />
      </ScrollView>
    </SafeAreaView>
  );
};

const Section = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => {
  const { colours } = useTheme();

  return (
    <View style={styles.section}>
      <Text style={[styles.sectionLabel, { color: colours.muted }]}>
        {label.toUpperCase()}
      </Text>
      <View
        style={[
          styles.card,
          { backgroundColor: colours.surface, borderColor: colours.border },
        ]}
      >
        {children}
      </View>
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 18,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
  },
  section: {
    gap: 8,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  card: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    gap: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  helper: {
    fontSize: 13,
    lineHeight: 18,
  },
  accountRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  body: {
    fontSize: 15,
  },
  noShrink: {
    flexShrink: 0,
  },
  email: {
    flexShrink: 1,
    textAlign: "right",
  },
});
