import { router, useLocalSearchParams } from "expo-router";
import Placeholder from "../components/Placeholder";
import TestButton from "../components/TestButton";

// TEMPORARY placeholder — Task Form & Camera replaces this whole file.
const TaskForm = () => {
  const { id } = useLocalSearchParams<{ id?: string }>();

  return (
    <Placeholder title={id ? "Edit task" : "New task"} owner="Task Form & Camera">
      <TestButton label="Close" onPress={() => router.back()} />
    </Placeholder>
  );
};

export default TaskForm;
