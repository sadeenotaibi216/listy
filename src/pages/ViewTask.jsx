import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Button from "../Button";

function ViewTask({
  tasks = [],
  completedCount = 0,
  deletedCount = 0,
  onRemoveTask,
  onCompleteTask,
}) {
  const [searchTerm, setSearchTerm] = useState("");

  const [sortByPriority, setSortByPriority] = useState(
    localStorage.getItem("sortByPriority") || false,
  );

  const navigate = useNavigate();

  const priorityOrder = {
    high: 1,
    medium: 2,
    low: 3,
  };

  useEffect(() => {
    localStorage.setItem("sortByPriority", sortByPriority.toString());
  }, [sortByPriority]);

  function isTaskOverdue(dueDate) {
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const taskDate = new Date(dueDate);

    taskDate.setHours(0, 0, 0, 0);

    return taskDate < today;
  }

  function handleSearchChange(event) {
    setSearchTerm(event.target.value);
  }

  function handlePrioritySort() {
    setSortByPriority(function (previousValue) {
      return !previousValue;
    });
  }

  function comparePriority(firstTask, secondTask) {
    const firstTaskNumber = priorityOrder[firstTask.priority];
    const secondTaskNumber = priorityOrder[secondTask.priority];

    return firstTaskNumber - secondTaskNumber;
  }

  const filteredTasks = tasks.filter(function (task) {
    return task.title.toLowerCase().includes(searchTerm.toLowerCase());
  });

  let displayedTasks = filteredTasks;

  if (sortByPriority) {
    displayedTasks = [...displayedTasks].sort(comparePriority);
  }

  function getPriorityStyle(priority) {
    if (priority === "high") {
      return "border-red-300 bg-red-100 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300";
    }

    if (priority === "medium") {
      return "border-yellow-300 bg-yellow-100 text-yellow-700 dark:border-yellow-800 dark:bg-yellow-950 dark:text-yellow-300";
    }

    return "border-green-300 bg-green-100 text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-300";
  }

  function getPriorityBorder(priority) {
    if (priority === "high") {
      return "border-l-red-500";
    }

    if (priority === "medium") {
      return "border-l-yellow-500";
    }

    return "border-l-green-500";
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              My Tasks
            </h1>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              {tasks.length}
            </span>
          </div>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            View and manage your active tasks
          </p>

          <div className="mx-auto mt-6 flex w-full max-w-xl flex-col gap-3 sm:flex-row">
            <input
              type="text"
              placeholder="🔍 Search tasks"
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:ring-blue-950"
            />

            <button
              type="button"
              onClick={handlePrioritySort}
              className={`shrink-0 rounded-xl border px-5 py-3 font-semibold transition ${
                sortByPriority
                  ? "border-blue-600 bg-blue-600 text-white hover:bg-blue-700"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
              }`}
            >
              {sortByPriority ? "✓ Priority Sorted" : "Sort by Priority"}
            </button>
          </div>

          {searchTerm && (
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              Showing {displayedTasks.length} of {tasks.length} tasks
            </p>
          )}
        </div>

        <div className="mb-10 grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={function () {
              navigate("/complete-task");
            }}
            className="flex items-center justify-between rounded-2xl border border-green-300 bg-green-50 px-6 py-5 text-left transition hover:-translate-y-1 hover:border-green-400 hover:bg-green-100 hover:shadow-md dark:border-green-900 dark:bg-green-950 dark:hover:bg-green-900"
          >
            <div>
              <p className="font-bold text-green-700 dark:text-green-300">
                ✅ Completed Tasks
              </p>

              <p className="mt-1 text-sm text-green-600 dark:text-green-400">
                View your finished tasks
              </p>
            </div>

            <span className="rounded-full bg-green-600 px-3 py-1 text-sm font-bold text-white">
              {completedCount}
            </span>
          </button>

          <button
            type="button"
            onClick={function () {
              navigate("/delete-task");
            }}
            className="flex items-center justify-between rounded-2xl border border-red-300 bg-red-50 px-6 py-5 text-left transition hover:-translate-y-1 hover:border-red-400 hover:bg-red-100 hover:shadow-md dark:border-red-900 dark:bg-red-950 dark:hover:bg-red-900"
          >
            <div>
              <p className="font-bold text-red-700 dark:text-red-300">
                🗑️ Recently Deleted
              </p>

              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                View your deleted tasks
              </p>
            </div>

            <span className="rounded-full bg-red-600 px-3 py-1 text-sm font-bold text-white">
              {deletedCount}
            </span>
          </button>
        </div>

        {tasks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="mb-4 text-5xl">📋</div>

            <h2 className="text-xl font-bold">No active tasks yet</h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Create a task and it will appear here.
            </p>

            <button
              type="button"
              onClick={function () {
                navigate("/create-task");
              }}
              className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Create Task
            </button>
          </div>
        ) : displayedTasks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="mb-4 text-5xl">🔍</div>

            <h2 className="text-xl font-bold">No tasks found</h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              No task matches “{searchTerm}”.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {displayedTasks.map(function (task) {
              const overdue = isTaskOverdue(task.dueDate);

              return (
                <div
                  key={task.id}
                  className={`rounded-2xl border border-l-4 border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900 ${getPriorityBorder(
                    task.priority,
                  )}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="break-words text-2xl font-bold text-slate-900 dark:text-white">
                      {task.title}
                    </h2>

                    <div className="flex flex-wrap justify-end gap-2">
                      {overdue && (
                        <span className="shrink-0 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
                          Overdue
                        </span>
                      )}

                      <span
                        className={`shrink-0 rounded-full border px-3 py-1 text-xs font-bold capitalize ${getPriorityStyle(
                          task.priority,
                        )}`}
                      >
                        {task.priority}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                    <p>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Category:
                      </span>{" "}
                      <span className="capitalize">{task.category}</span>
                    </p>

                    <p>
                      <span
                        className={`font-semibold ${
                          overdue
                            ? "text-red-600 dark:text-red-400"
                            : "text-slate-800 dark:text-slate-200"
                        }`}
                      >
                        Due date:
                      </span>{" "}
                      <span
                        className={
                          overdue
                            ? "font-semibold text-red-600 dark:text-red-400"
                            : ""
                        }
                      >
                        {task.dueDate}
                      </span>
                    </p>

                    <p>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Description:
                      </span>{" "}
                      {task.description || "No description"}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-200 pt-5 dark:border-slate-700">
                    <Button
                      onClick={function () {
                        onCompleteTask(task.id);
                      }}
                      className="border-green-300 bg-green-50 text-green-700 hover:border-green-400 hover:bg-green-100 dark:border-green-800 dark:bg-green-950 dark:text-green-300 dark:hover:bg-green-900"
                    >
                      ✓ Complete
                    </Button>

                    <Button
                      onClick={function () {
                        navigate(`/edit-task/${task.id}`);
                      }}
                      className="border-blue-300 bg-blue-50 text-blue-700 hover:border-blue-400 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300 dark:hover:bg-blue-900"
                    >
                      ✏️ Edit
                    </Button>

                    <Button
                      onClick={function () {
                        onRemoveTask(task.id);
                      }}
                      className="border-red-300 bg-red-50 text-red-700 hover:border-red-400 hover:bg-red-100 dark:border-red-800 dark:bg-red-950 dark:text-red-300 dark:hover:bg-red-900"
                    >
                      🗑️ Delete
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

export default ViewTask;
