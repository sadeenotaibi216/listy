import { useState } from "react";
import * as yup from "yup";
// import { useNavigate } from "react-router";
const taskSchema = yup.object({
  title: yup
    .string()
    .trim()
    .required("Title is required")
    .min(3, "Title must contain at least 3 characters"),

  category: yup.string().required("Category is required"),

  dueDate: yup.string().required("Due date is required"),

  priority: yup.string().required("Priority is required"),

  description: yup
    .string()
    .max(200, "Description cannot exceed 200 characters"),
});

function CreateTask({ onAddTask }) {
  // const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    category: "",
    dueDate: "",
    priority: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: "",
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    try {
      taskSchema.validateSync(form, {
        abortEarly: false,
      });

      setErrors({});
      onAddTask(form);
      alert("Task created successfully!");

      setForm({
        title: "",
        category: "",
        dueDate: "",
        priority: "",
        description: "",
      });
      // navigate("/");
    } catch (error) {
      const newErrors = {};

      error.inner.forEach((currentError) => {
        if (!newErrors[currentError.path]) {
          newErrors[currentError.path] = currentError.message;
        }
      });

      setErrors(newErrors);
    }
  }

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-4 py-12 dark:bg-slate-950">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-lg space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-700 dark:bg-slate-900 sm:p-8"
      >
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Create Task
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Add the task details below.
          </p>
        </div>

        {/* Task title */}
        <div>
          <label
            htmlFor="title"
            className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            Task Title
          </label>

          <input
            id="title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter task title"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-400 dark:focus:ring-blue-950"
          />

          {errors.title && (
            <p className="mt-1.5 text-sm font-medium text-red-500">
              {errors.title}
            </p>
          )}
        </div>

        {/* Category */}
        <div>
          <label
            htmlFor="category"
            className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            Category
          </label>

          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-blue-400 dark:focus:ring-blue-950"
          >
            <option value="">Choose a category</option>
            <option value="work">Work</option>
            <option value="study">Study</option>
            <option value="personal">Personal</option>
            <option value="other">Other</option>
          </select>

          {errors.category && (
            <p className="mt-1.5 text-sm font-medium text-red-500">
              {errors.category}
            </p>
          )}
        </div>

        {/* Due date */}
        <div>
          <label
            htmlFor="dueDate"
            className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            Due Date
          </label>

          <input
            id="dueDate"
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-blue-400 dark:focus:ring-blue-950"
          />

          {errors.dueDate && (
            <p className="mt-1.5 text-sm font-medium text-red-500">
              {errors.dueDate}
            </p>
          )}
        </div>

        {/* Priority */}
        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
            Priority
          </legend>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-700 transition hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500">
              <input
                type="radio"
                name="priority"
                value="low"
                checked={form.priority === "low"}
                onChange={handleChange}
                className="accent-blue-600"
              />
              Low
            </label>

            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-700 transition hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500">
              <input
                type="radio"
                name="priority"
                value="medium"
                checked={form.priority === "medium"}
                onChange={handleChange}
                className="accent-blue-600"
              />
              Medium
            </label>

            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-700 transition hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500">
              <input
                type="radio"
                name="priority"
                value="high"
                checked={form.priority === "high"}
                onChange={handleChange}
                className="accent-blue-600"
              />
              High
            </label>
          </div>

          {errors.priority && (
            <p className="mt-1.5 text-sm font-medium text-red-500">
              {errors.priority}
            </p>
          )}
        </fieldset>

        {/* Description */}
        <div>
          <label
            htmlFor="description"
            className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            Description
          </label>

          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="4"
            placeholder="Enter task description"
            className="w-full resize-none rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-400 dark:focus:ring-blue-950"
          />

          <div className="flex items-start justify-between gap-4">
            {errors.description ? (
              <p className="mt-1.5 text-sm font-medium text-red-500">
                {errors.description}
              </p>
            ) : (
              <span />
            )}

            <p className="mt-1.5 shrink-0 text-sm text-slate-400">
              {form.description.length}/200
            </p>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-blue-200 dark:bg-blue-500 dark:hover:bg-blue-600 dark:focus:ring-blue-950"
        >
          Add Task
        </button>
      </form>
    </main>
  );
}

export default CreateTask;
