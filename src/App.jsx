import { useEffect, useState } from "react";
import { Route, Routes } from "react-router";

import Header from "./Header.jsx";
import Middle from "./Middle.jsx";
import CreateTask from "./pages/CreateTask.jsx";
import ViewTask from "./pages/ViewTask.jsx";
import DeletedTask from "./pages/DeletedTask.jsx";
import CompletedTask from "./pages/CompletedTask.jsx";

function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );

  const [completedTasks, setCompletedTasks] = useState([]);
  const [deletedTasks, setDeletedTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    localStorage.setItem("theme", theme);

    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function onToggleTheme() {
    setTheme((previousTheme) => (previousTheme === "dark" ? "light" : "dark"));
  }

  function addTask(newTask) {
    const taskWithId = {
      ...newTask,
      id: Date.now(),
    };

    setTasks((previousTasks) => [...previousTasks, taskWithId]);
  }

  function removeTask(taskId) {
    const remainingTasks = [];
    let taskToDelete = null;

    for (let i = 0; i < tasks.length; i++) {
      const currentTask = tasks[i];

      if (currentTask.id !== taskId) {
        remainingTasks.push(currentTask);
      } else {
        taskToDelete = currentTask;
      }
    }

    setTasks(remainingTasks);

    if (taskToDelete) {
      setDeletedTasks((previousDeletedTasks) => [
        ...previousDeletedTasks,
        taskToDelete,
      ]);
    }
  }

  function completeTask(taskId) {
    const remainingTasks = [];
    let taskToComplete = null;

    for (let i = 0; i < tasks.length; i++) {
      const currentTask = tasks[i];

      if (currentTask.id !== taskId) {
        remainingTasks.push(currentTask);
      } else {
        taskToComplete = currentTask;
      }
    }

    setTasks(remainingTasks);

    if (taskToComplete) {
      setCompletedTasks((previousCompletedTasks) => [
        ...previousCompletedTasks,
        taskToComplete,
      ]);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header
        theme={theme}
        onToggleTheme={onToggleTheme}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <Routes>
        <Route path="/" element={<Middle />} />

        <Route
          path="/create-task"
          element={<CreateTask onAddTask={addTask} />}
        />

        <Route
          path="/view-tasks"
          element={
            <ViewTask
              tasks={tasks}
              onCompleteTask={completeTask}
              onRemoveTask={removeTask}
            />
          }
        />

        <Route
          path="/complete-task"
          element={<CompletedTask completedTasks={completedTasks} />}
        />

        <Route
          path="/delete-task"
          element={<DeletedTask deletedTasks={deletedTasks} />}
        />
      </Routes>
    </div>
  );
}

export default App;
