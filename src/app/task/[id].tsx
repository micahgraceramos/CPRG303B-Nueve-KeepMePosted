import { router, useLocalSearchParams } from "expo-router";
import Placeholder from "../../components/Placeholder";
import TestButton from "../../components/TestButton";
import { useTasks } from "../../context/TaskContext";

//TEMPORARY placeholder for Task Form & Camera replaces this whole file.
const TaskDetail = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks } = useTasks();
  const task = tasks.find((t) => t.id === id);

  return (
    <Placeholder title={task ? task.title : "Task Detail"} owner="Task Form & Camera">
      <TestButton
        label="Edit"
        onPress={() => router.push({ pathname: "/task-form", params: { id } })}
      />
      <TestButton label="Back" onPress={() => router.back()} />
    </Placeholder>
  );
};

export default TaskDetail;
