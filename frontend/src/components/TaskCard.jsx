import React from "react";

const statusColor = {
  "pending": "bg-yellow-100 text-yellow-800",
  "in-progress": "bg-blue-100 text-blue-800",
  "completed": "bg-green-100 text-green-800",
};

export default function TaskCard({ task, onDelete, onUpdate }) {
  return (
    <div className="bg-gray-100 p-4 rounded-2xl shadow-md hover:shadow-lg transition">
      <div className="flex justify-between items-start gap-3">
        <div>
          <h3 className="text-gray-800 font-semibold text-lg">{task.title}</h3>
          <p className="text-gray-600 mt-2 text-sm">{task.description || "No description"}</p>
          <div className="mt-3 flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor[task.status]}`}>
              {task.status}
            </span>
            <span className="text-gray-500 text-xs">
              Created: {new Date(task.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <button
            onClick={() =>
              onUpdate(task._id, {
                status:
                  task.status === "pending"
                    ? "in-progress"
                    : task.status === "in-progress"
                    ? "completed"
                    : "pending",
              })
            }
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1 rounded-lg transition text-sm"
          >
            Next
          </button>

          <button
            onClick={() => onDelete(task._id)}
            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg transition text-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
