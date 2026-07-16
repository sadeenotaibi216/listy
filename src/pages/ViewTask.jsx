import Button from "../Button";

function ViewTasks({ tasks, onCompleteTask, onRemoveTask }) {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            My Tasks
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            View and manage your active tasks
          </p>
        </div>

        {tasks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="mb-3 text-4xl">📋</div>

            <p className="font-medium text-slate-600 dark:text-slate-300">
              You have not created any tasks yet
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-800"
              >
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {task.title}
                  </h2>

                  <span className="shrink-0 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold capitalize text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    {task.priority}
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
                      Description:
                    </span>{" "}
                    {task.description || "No description"}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-200 pt-5 dark:border-slate-700">
                  <Button
                    onClick={() => onCompleteTask(task.id)}
                    className="border-green-200 bg-green-50 text-green-700 hover:border-green-300 hover:bg-green-100 dark:border-green-900 dark:bg-green-950 dark:text-green-300 dark:hover:bg-green-900"
                  >
                    Mark As Completed
                  </Button>

                  <Button
                    onClick={() => onRemoveTask(task.id)}
                    className="border-red-200 bg-red-50 text-red-700 hover:border-red-300 hover:bg-red-100 dark:border-red-900 dark:bg-red-950 dark:text-red-300 dark:hover:bg-red-900"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default ViewTasks;
