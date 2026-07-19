import { NavLink } from "react-router";

function CompletedTasks({ completedTasks = [], onRestoreTask, onDeleteTask }) {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <div className="flex items-center justify-center gap-3">
            <h1 className="text-3xl font-bold sm:text-4xl">Completed Tasks</h1>

            <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-700 dark:bg-green-950 dark:text-green-300">
              {completedTasks.length}
            </span>
          </div>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Tasks that you have successfully finished
          </p>
        </div>

        {completedTasks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-green-300 bg-green-50 px-6 py-14 text-center shadow-sm dark:border-green-900 dark:bg-green-950/30">
            <div className="mb-4 text-5xl">✅</div>

            <h2 className="text-xl font-bold">No completed tasks yet</h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Complete an active task and it will appear here.
            </p>

            <NavLink
              to="/view-tasks"
              className="mt-6 inline-block rounded-xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              View Active Tasks
            </NavLink>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {completedTasks.map(function (task) {
              return (
                <div
                  key={task.id}
                  className="rounded-2xl border border-green-300 bg-green-50 p-6 shadow-sm dark:border-green-900 dark:bg-green-950/40"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-2xl font-bold text-slate-700 line-through dark:text-slate-300">
                      {task.title}
                    </h2>

                    <span className="rounded-full bg-green-600 px-3 py-1 text-xs font-bold text-white">
                      Completed
                    </span>
                  </div>

                  <div className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                    <p>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Category:
                      </span>{" "}
                      <span className="capitalize">{task.category}</span>
                    </p>

                    <p>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Due date:
                      </span>{" "}
                      {task.dueDate}
                    </p>

                    <p>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Priority:
                      </span>{" "}
                      <span className="capitalize">{task.priority}</span>
                    </p>

                    <p>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Description:
                      </span>{" "}
                      {task.description || "No description"}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3 border-t border-green-200 pt-5 dark:border-green-900">
                    <button
                      type="button"
                      onClick={function () {
                        onRestoreTask(task.id);
                      }}
                      className="rounded-xl bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
                    >
                      Restore
                    </button>

                    <button
                      type="button"
                      onClick={function () {
                        const userConfirmed = window.confirm(
                          "Permanently delete this task?",
                        );

                        if (userConfirmed) {
                          onDeleteTask(task.id);
                        }
                      }}
                      className="rounded-xl bg-red-600 px-4 py-2 font-semibold text-white transition hover:bg-red-700"
                    >
                      Delete
                    </button>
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

export default CompletedTasks;
