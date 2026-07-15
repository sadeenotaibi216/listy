import { useState } from "react";
import * as yup from "yup";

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
    } catch (error) {
      const newErrors = {};

      error.inner.forEach((currentError) => {
        // Keep only the first error for each field.
        if (!newErrors[currentError.path]) {
          newErrors[currentError.path] = currentError.message;
        }
      });

      setErrors(newErrors);
    }
  }

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-white px-4 py-10 dark:bg-gray-950">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-md space-y-5 rounded-xl border border-gray-300 bg-white p-8 dark:border-gray-700 dark:bg-gray-900"
      >
        <h1 className="text-3xl font-bold text-black dark:text-white">
          Create Task
        </h1>

        {/* Task title */}
        <div>
          <label
            htmlFor="title"
            className="mb-2 block font-semibold text-black dark:text-white"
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
            className="w-full rounded-lg border border-gray-400 bg-white px-4 py-3 text-black outline-none focus:border-sky-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          />

          {errors.title && (
            <p className="mt-1 text-sm text-red-500">{errors.title}</p>
          )}
        </div>

        {/* Category */}
        <div>
          <label
            htmlFor="category"
            className="mb-2 block font-semibold text-black dark:text-white"
          >
            Select Category
          </label>

          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-400 bg-white px-4 py-3 text-black outline-none focus:border-sky-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          >
            <option value="">Choose a category</option>

            <option value="work">Work</option>
            <option value="study">Study</option>
            <option value="personal">Personal</option>
            <option value="other">Other</option>
          </select>

          {errors.category && (
            <p className="mt-1 text-sm text-red-500">{errors.category}</p>
          )}
        </div>

        {/* Due date */}
        <div>
          <label
            htmlFor="dueDate"
            className="mb-2 block font-semibold text-black dark:text-white"
          >
            Due Date
          </label>

          <input
            id="dueDate"
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-400 bg-white px-4 py-3 text-black outline-none focus:border-sky-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          />

          {errors.dueDate && (
            <p className="mt-1 text-sm text-red-500">{errors.dueDate}</p>
          )}
        </div>

        {/* Priority */}
        <fieldset>
          <legend className="mb-2 font-semibold text-black dark:text-white">
            Priority
          </legend>

          <div className="flex gap-6 text-black dark:text-white">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="priority"
                value="low"
                checked={form.priority === "low"}
                onChange={handleChange}
              />
              Low
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="priority"
                value="medium"
                checked={form.priority === "medium"}
                onChange={handleChange}
              />
              Medium
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="priority"
                value="high"
                checked={form.priority === "high"}
                onChange={handleChange}
              />
              High
            </label>
          </div>

          {errors.priority && (
            <p className="mt-1 text-sm text-red-500">{errors.priority}</p>
          )}
        </fieldset>

        {/* Description */}
        <div>
          <label
            htmlFor="description"
            className="mb-2 block font-semibold text-black dark:text-white"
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
            className="w-full resize-none rounded-lg border border-gray-400 bg-white px-4 py-3 text-black outline-none focus:border-sky-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          />

          <div className="flex justify-between">
            {errors.description ? (
              <p className="mt-1 text-sm text-red-500">{errors.description}</p>
            ) : (
              <span />
            )}

            <p className="mt-1 text-sm text-gray-500">
              {form.description.length}/200
            </p>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-sky-500 px-4 py-3 font-semibold text-white transition-colors hover:bg-sky-600"
        >
          Add Task
        </button>
      </form>
    </main>
  );
}

export default CreateTask;
