import { useEffect, useState } from "react";
import { Route, Routes } from "react-router";

import Header from "./Header.jsx";
import Middle from "./Middle.jsx";

import CreateTask from "./pages/CreateTask.jsx";
import ViewTask from "./pages/ViewTask.jsx";
import DeletedTask from "./pages/DeletedTask.jsx";
import CompletedTask from "./pages/CompletedTask.jsx";
import EditTask from "./pages/EditTask.jsx";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const [completedTasks, setCompletedTasks] = useState([]);
  const [deletedTasks, setDeletedTasks] = useState([]);

  useEffect(() => {
    localStorage.setItem("theme", theme);

    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function onToggleTheme() {
    setTheme((previousTheme) => {
      return previousTheme === "dark" ? "light" : "dark";
    });
  }

  function addTask(newTask) {
    const taskWithId = {
      ...newTask,
      id: Date.now(),
    };

    setTasks((previousTasks) => [...previousTasks, taskWithId]);
  }

  function removeTask(taskId) {
    const userConfirmed = window.confirm(
      "Are you sure you want to delete this task?",
    );

    if (!userConfirmed) {
      return;
    }

    const remainingTasks = [];
    let taskToDelete = null;

    for (let i = 0; i < tasks.length; i++) {
      const currentTask = tasks[i];

      if (currentTask.id === taskId) {
        taskToDelete = currentTask;
      } else {
        remainingTasks.push(currentTask);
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

      if (currentTask.id === taskId) {
        taskToComplete = currentTask;
      } else {
        remainingTasks.push(currentTask);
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

  function editTask(taskId, updatedTask) {
    setTasks((previousTasks) =>
      previousTasks.map((task) => {
        if (task.id === taskId) {
          return {
            ...task,
            ...updatedTask,
          };
        }

        return task;
      }),
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header theme={theme} onToggleTheme={onToggleTheme} />

      <Routes>
        <Route
          path="/"
          element={
            <Middle
              tasksCount={tasks.length}
              completedCount={completedTasks.length}
              deletedCount={deletedTasks.length}
            />
          }
        />

        <Route
          path="/create-task"
          element={<CreateTask onAddTask={addTask} />}
        />

        <Route
          path="/view-tasks"
          element={
            <ViewTask
              tasks={tasks}
              completedCount={completedTasks.length}
              deletedCount={deletedTasks.length}
              onRemoveTask={removeTask}
              onCompleteTask={completeTask}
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

        <Route
          path="/edit-task/:taskId"
          element={<EditTask tasks={tasks} onEditTask={editTask} />}
        />
      </Routes>
    </div>
  );
}

export default App;
