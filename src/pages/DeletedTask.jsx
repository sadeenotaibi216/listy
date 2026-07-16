function DeletedTask({ deletedTasks }) {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Recently Deleted
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Tasks that you recently removed
          </p>
        </div>

        {deletedTasks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="mb-3 text-4xl">🗑️</div>

            <p className="font-medium text-slate-600 dark:text-slate-300">
              No deleted tasks yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {deletedTasks.map((deletedTask) => (
              <div
                key={deletedTask.id}
                className="rounded-2xl border border-rose-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-rose-900 dark:bg-slate-900"
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <h2 className="text-2xl font-bold text-slate-500 line-through dark:text-slate-400">
                    {deletedTask.title}
                  </h2>

                  <span className="shrink-0 rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                    Deleted
                  </span>
                </div>

                <div className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
                  <p>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Category:
                    </span>{" "}
                    {deletedTask.category}
                  </p>

                  <p>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Due date:
                    </span>{" "}
                    {deletedTask.dueDate}
                  </p>

                  <p>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Priority:
                    </span>{" "}
                    {deletedTask.priority}
                  </p>

                  <p>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Description:
                    </span>{" "}
                    {deletedTask.description || "No description"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default DeletedTask;
