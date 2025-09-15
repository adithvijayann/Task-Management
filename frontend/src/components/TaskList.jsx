import React from "react";
import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onDelete, onUpdate }) {
  return (
    <>
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </>
  );
}
