import NavButton from "./NavButton.jsx";

function Middle() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-5 py-14 dark:bg-slate-950">
      <div className="w-full max-w-3xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Manage Your Tasks
          </h1>

          <p className="mt-3 text-slate-500 dark:text-slate-400">
            Choose what you would like to do
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <NavButton to="/create-task">Create Task</NavButton>

          <NavButton to="/view-tasks">View Tasks</NavButton>

          <NavButton to="/complete-task">Completed Tasks</NavButton>

          <NavButton to="/delete-task">Recently Deleted Tasks</NavButton>
        </div>
      </div>
    </main>
  );
}

export default Middle;
