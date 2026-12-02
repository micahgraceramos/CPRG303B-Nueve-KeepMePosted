import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import AuthProvider, { useAuth } from "../context/AuthContext";
import TaskProvider from "../context/TaskContext";
import ThemeProvider, { useTheme } from "../context/ThemeContext";

const AppStack = () => {
  const { session, loading } = useAuth();
  const { theme, colours } = useTheme();

  if (loading) {
    return (
      <View style={[styles.loading, { backgroundColor: colours.background }]}>
        <ActivityIndicator size="large" color={colours.primary} />
      </View>
    );
  }

  return (
    <>
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colours.background },
        }}
      >
        <Stack.Protected guard={session !== null}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="task/[id]" />
          <Stack.Screen name="task-form" options={{ presentation: "modal" }} />
        </Stack.Protected>

        <Stack.Protected guard={session === null}>
          <Stack.Screen name="sign-in" />
          <Stack.Screen name="sign-up" />
        </Stack.Protected>
      </Stack>
    </>
  );
};

const RootLayout = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <TaskProvider>
          <AppStack />
        </TaskProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default RootLayout;

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
