function CompletedTask({ completedTasks }) {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Completed Tasks
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Tasks that you have successfully finished
          </p>
        </div>

        {completedTasks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="mb-3 text-4xl">✓</div>

            <p className="font-medium text-slate-600 dark:text-slate-300">
              No completed tasks yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {completedTasks.map((completedTask) => (
              <div
                key={completedTask.id}
                className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-emerald-900 dark:bg-slate-900"
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <h2 className="text-2xl font-bold text-slate-500 line-through dark:text-slate-400">
                    {completedTask.title}
                  </h2>

                  <span className="shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    ✓ Completed
                  </span>
                </div>

                <div className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
                  <p>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Category:
                    </span>{" "}
                    {completedTask.category}
                  </p>

                  <p>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Due date:
                    </span>{" "}
                    {completedTask.dueDate}
                  </p>

                  <p>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Priority:
                    </span>{" "}
                    {completedTask.priority}
                  </p>

                  <p>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Description:
                    </span>{" "}
                    {completedTask.description || "No description"}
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

export default CompletedTask;
