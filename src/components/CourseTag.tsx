import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "../context/ThemeContext";

type Props = {
  course: string;
};


const CourseTag = ({ course }: Props) => {
  const { colours } = useTheme();

  return (
    <View style={[styles.tag, { backgroundColor: colours.tagBackground }]}>
      <Text style={[styles.text, { color: colours.tagText }]}>{course}</Text>
    </View>
  );
};

export default CourseTag;

const styles = StyleSheet.create({
  tag: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  text: {
    fontSize: 12,
    fontWeight: "700",
  },
});
