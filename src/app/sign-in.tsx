import { Link } from "expo-router";
import { StyleSheet } from "react-native";
import Placeholder from "../components/Placeholder";
import TestButton from "../components/TestButton";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

//TEMPORARY placeholder — Accounts & Task Data replaces this whole file.
const SignIn = () => {
  const { testSignIn } = useAuth();
  const { colours } = useTheme();

  return (
    <Placeholder title="Sign In" owner="Accounts & Task Data">
      <TestButton
        label="Continue (test only)"
        onPress={() => testSignIn("firstname.lastname@edu.sait.ca")}
      />
      <Link href="/sign-up" style={[styles.link, { color: colours.link }]}>
        Go to Sign Up
      </Link>
    </Placeholder>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  link: {
    fontSize: 15,
    fontWeight: "600",
    padding: 10,
  },
});
