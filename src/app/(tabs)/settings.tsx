import Placeholder from "../../components/Placeholder";
import TestButton from "../../components/TestButton";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

//TEMPORARY placeholder for Dark Mode and Sign out
const Settings = () => {
  const { signOut } = useAuth();
  const { theme, setTheme } = useTheme();

  return (
    <Placeholder title="Settings" owner="Database & Settings">
      <TestButton
        label={theme === "light" ? "Try dark theme (test only)" : "Back to light (test only)"}
        onPress={() => setTheme(theme === "light" ? "dark" : "light")}
      />
      <TestButton label="Sign out (test only)" onPress={signOut} />
    </Placeholder>
  );
};

export default Settings;
