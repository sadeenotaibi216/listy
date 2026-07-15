import { useEffect, useState } from "react";
import { Route, Routes } from "react-router";

import Header from "./Header.jsx";
import Middle from "./Middle.jsx";
import CreateTask from "./pages/CreateTask.jsx";

function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  useEffect(() => {
    localStorage.setItem("theme", theme);

    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );

  //   if (savedTasks) {
  //     return JSON.parse(savedTasks);
  //   }

  //   return [];
  // });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const [searchTerm, setSearchTerm] = useState("");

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

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-white text-black dark:bg-gray-950 dark:text-white">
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
      </Routes>
    </div>
  );
}

export default App;
