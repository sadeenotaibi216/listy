import { NavLink } from "react-router";

function Middle({ tasksCount, completedCount, deletedCount }) {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="w-full max-w-3xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">Manage Your Tasks</h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Choose what you would like to do
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <NavLink
            to="/create-task"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-600"
          >
            <div className="mb-4 text-3xl">➕</div>

            <h2 className="text-lg font-bold">Create Task</h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Add a new task to your list
            </p>
          </NavLink>

          <NavLink
            to="/view-tasks"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-600"
          >
            <div className="flex items-start justify-between">
              <div className="text-3xl">📋</div>

              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                {tasksCount}
              </span>
            </div>

            <h2 className="mt-4 text-lg font-bold">View Tasks</h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Manage your active tasks
            </p>
          </NavLink>

          <NavLink
            to="/complete-task"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-400 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:hover:border-green-700"
          >
            <div className="flex items-start justify-between">
              <div className="text-3xl">✅</div>

              <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-700 dark:bg-green-950 dark:text-green-300">
                {completedCount}
              </span>
            </div>

            <h2 className="mt-4 text-lg font-bold">Completed Tasks</h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              View your finished tasks
            </p>
          </NavLink>

          <NavLink
            to="/delete-task"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-red-400 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:hover:border-red-700"
          >
            <div className="flex items-start justify-between">
              <div className="text-3xl">🗑️</div>

              <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-bold text-red-700 dark:bg-red-950 dark:text-red-300">
                {deletedCount}
              </span>
            </div>

            <h2 className="mt-4 text-lg font-bold">Recently Deleted</h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              View your removed tasks
            </p>
          </NavLink>
        </div>
      </div>
    </main>
  );
}

export default Middle;
