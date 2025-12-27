import React from "react";

import { Pencil } from "lucide-react";
import { Trash } from "lucide-react";
import { RefreshCcw } from "lucide-react";
import { Download } from "lucide-react";
import { Upload } from "lucide-react";

import { useState } from "react";
import type { TodoTypes } from "../todo";
// import TodoService from "../TodoService";

export default function TaskManager2() {
  const [tasks, setTasks] = useState<TodoTypes[]>([]);
  const [input, setInput] = useState("");

  const [editingId, setEditingId] = useState<string | number | null>(null);
  const [editingText, setEditingText] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  // Upload data

  console.log("Read refreshing task list");
  console.log("Current tasks", tasks);

  // Stimulate loading delay

  // setTimeout(() => {

  // }, 1000)

  //CREATE

  const createTask = () => {
    if (!input.trim()) {
      console.log("Please create a task");
      return;
    }

    const taskData: TodoTypes = {
      id: Date.now().toString(),
      title: input.trim(),
      status: "pending",
      completed: false,
      pending: true,
      dateCreated: new Date().toLocaleString(),
    };

    console.log("Adding new task", taskData);

    setTasks((prev) => [...prev, taskData]);

    // Clear input after adding value to the field

    setInput("");

    console.log("Task added!");
  };

  const handleEnterButtonPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      createTask();
    }
  };

  // task pending and completion

  const handleToggle = (task: TodoTypes) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === task.id
          ? {
              ...t,
              completed: !t.completed,
              pending: t.completed,
              status: t.completed ? "pending" : "completed",
            }
          : t
      )
    );
  };

  // deleting taks

  const handleDelete = (id: number | string) => {
    setTasks((prev) => {
      const updatedTasks = prev.filter((task) => task.id !== id);
      return updatedTasks;
    });
  };

  // edit a task

  const handleEdit = (task: TodoTypes) => {
    setEditingId(task.id);
    setEditingText(task.title);
  };

  // save what you edited

  const handleSaveEdit = (id: string | number) => {
    if (!editingText.trim()) return; //avoid empty strings

    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              title: editingText,
            }
          : task
      )
    );

    setEditingId(null);
    setEditingText("");
  };

  //   refresh

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setTasks((prev) => [...prev]);

      setInput("");
      setEditingId(null);
      setEditingText("");
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl mt-30">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-3">
            📝 CRUD Task Manager
          </h1>
          <p className="text-sm text-gray-500">
            Local Storage Version - No Backend Required!
          </p>
        </div>
        <div className="flex gap-2">
          <button
            className={`p-2 rounded hover:bg-gray-100 transition ${
              isLoading ? "cursor-not-allowed opacity-50" : ""
            }`}
            disabled={isLoading}
            onClick={handleRefresh}
          >
            <RefreshCcw size={20} className={isLoading ? "animate-spin" : ""} />
          </button>

          <button className="p-2 rounded hover:bg-gray-100">
            <Download size={20} />
          </button>

          <button className="p-2 rounded hover:bg-gray-100">
            <Upload size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="p-4 bg-blue-50 rounded text-center">
          <div className="text-xl font-bold">{tasks.length}</div>
          <div className="text-sm text-gray-600">Total Tasks</div>
        </div>

        <div className="p-4 bg-green-50 rounded text-center">
          <div className="text-xl font-bold text-green-900">
            {tasks.filter((t) => t.completed).length}
          </div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>

        <div className="p-4 bg-orange-50 rounded text-center">
          <div className="text-xl font-bold text-red-700">
            {tasks.filter((t) => t.pending).length}
          </div>
          <div className="text-sm text-gray-600">Pending</div>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter a new task..."
          onKeyDown={handleEnterButtonPress}
          className="flex-1 p-2 border border-gray-600 text-gray-700"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
          onClick={createTask}
        >
          + Add Task
        </button>
      </div>

      {tasks.length === 0 ? (
        <div>
          <p>No tasks yet!</p>
          <p>Add your task above</p>
        </div>
      ) : (
        <div className="space-y-2">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between p-4 border rounded border-gray-600"
            >
              <p>{task.id}</p>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  checked={task.completed}
                  onChange={() => handleToggle(task)}
                />

                <div>
                  {editingId === task.id ? (
                    <div className="flex gap-2 items-center">
                      <input
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        className="p-1 border border-gray-400"
                      />

                      <button
                        className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-700"
                        onClick={() => handleSaveEdit(task.id)}
                      >
                        Save
                      </button>

                      <button
                        className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`font-semibold ${
                        task.completed ? "line-through text-gray-400" : ""
                      }`}
                    >
                      {task.title}
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <div className="text-xs text-gray-500">
                      {task.dateCreated}
                    </div>
                    <span
                      className={`px-2 py-0.5 text-xs rounded-full ${
                        task.completed
                          ? "bg-green-200 text-green-800"
                          : "bg-orange-200 text-orange-800"
                      }`}
                    >
                      {task.completed ? "completed" : "pending"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {editingId !== task.id && (
                  <button
                    className="p-1 hover:bg-gray-100 rounded bg-blue-100"
                    onClick={() => handleEdit(task)}
                  >
                    <Pencil color="blue" size={20} />
                  </button>
                )}
                <button
                  className="p-1 hover:bg-red-100 rounded bg-red-100"
                  onClick={() => handleDelete(task.id)}
                >
                  <Trash color="red" size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
