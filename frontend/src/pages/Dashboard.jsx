import { useEffect, useState, useContext } from "react";
import API from "../api";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const { logout } = useContext(AuthContext);

  const fetchTasks = async () => {
    try {
      const { data } = await API.get("/tasks");
      setTasks(data);
    } catch (err) {
      console.error("Fetch tasks error:", err.response || err);
      if (err.response?.status === 401) logout();
      toast.error("Error fetching tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (form) => {
    try {
      const { data } = await API.post("/tasks", form);
      setTasks([...tasks, data]);
      toast.success("Task added");
    } catch (err) {
      console.error("Add task error:", err.response || err);
      toast.error(err.response?.data?.message || "Error adding task");
      throw err; 
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
      toast.success("Task deleted");
    } catch (err) {
      console.error("Delete task error:", err.response || err);
      toast.error("Error deleting task");
    }
  };

  const updateTask = async (id, updates) => {
    try {
      const { data } = await API.put(`/tasks/${id}`, updates);
      setTasks(tasks.map((t) => (t._id === id ? data : t)));
      toast.success("Task updated");
    } catch (err) {
      console.error("Update task error:", err.response || err);
      toast.error("Error updating task");
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description?.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" ? true : task.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-2 mb-6 items-start md:items-center">
          <input
            type="text"
            placeholder="Search tasks..."
            className="border p-2 flex-1 rounded-md focus:outline-none focus:ring focus:border-blue-300"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="border p-2 rounded-md mt-2 md:mt-0"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Task Form */}
        <div className="mb-6 bg-white p-4 rounded-md shadow">
          <TaskForm onAdd={addTask} />
        </div>

        {/* Task List */}
        <div className="space-y-4">
          {filteredTasks.length > 0 ? (
            <TaskList
              tasks={filteredTasks}
              onDelete={deleteTask}
              onUpdate={updateTask}
            />
          ) : (
            <div className="text-gray-500 text-center py-10">
              No tasks found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
