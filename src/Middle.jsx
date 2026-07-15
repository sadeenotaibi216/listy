import NavButton from "./NavButton.jsx";

function Middle() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center">
      <div className="grid grid-cols-2 gap-10">
        <NavButton to="/create-task">Create Task</NavButton>

        <NavButton to="/view-tasks">View Tasks</NavButton>

        <NavButton to="/completed-tasks">Completed Tasks</NavButton>

        <NavButton to="/deleted-tasks">Recently Deleted Tasks</NavButton>
      </div>
    </main>
  );
}

export default Middle;
