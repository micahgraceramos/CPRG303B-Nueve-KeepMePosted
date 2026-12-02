import { Link } from "expo-router";
import { StyleSheet } from "react-native";
import Placeholder from "../components/Placeholder";
import { useTheme } from "../context/ThemeContext";

//TEMPORARY placeholder — Accounts & Task Data replaces this whole file.
const SignUp = () => {
  const { colours } = useTheme();

  return (
    <Placeholder title="Sign Up" owner="Accounts & Task Data">
      <Link href="/sign-in" style={[styles.link, { color: colours.link }]}>
        Back to Sign In
      </Link>
    </Placeholder>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  link: {
    fontSize: 15,
    fontWeight: "600",
    padding: 10,
  },
});
