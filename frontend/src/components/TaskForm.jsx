import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [form, setForm] = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    console.log("Form submitted!", form); 
    if (!form.title.trim()) return;

    setLoading(true);
    try {
      
      await onAdd({ ...form, status: "pending" });
      setForm({ title: "", description: "" });
    } catch (err) {
      console.error("Add task failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white p-4 rounded-2xl shadow-lg flex gap-3 items-center"
    >
      <input
        type="text"
        placeholder="Create a new task..."
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        className="flex-1 bg-gray-100 text-black border border-gray-300 rounded-lg px-4 py-3 placeholder-gray-500 focus:outline-none focus:ring focus:border-blue-400"
      />
      <input
        type="text"
        placeholder="Short description (optional)"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="flex-1 hidden md:block bg-gray-100 text-black border border-gray-300 rounded-lg px-4 py-3 placeholder-gray-500 focus:outline-none focus:ring focus:border-blue-400"
      />
      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition disabled:opacity-50"
        disabled={loading}
      >
        {loading ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
}
