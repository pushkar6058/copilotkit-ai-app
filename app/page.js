"use client";

import { useState } from "react";
import { CopilotPopup } from "@copilotkit/react-ui";
import { useCopilotAction } from "@copilotkit/react-core"

export default function Home() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  useCopilotAction({
    name: "addTodoItem",
    description: "Add a newTodo to list",
   
    parameters: [
      {
        name: "todoText",
        type: "string",
        description: "the text of todo item to add",
        required: true,
      },
    ],
    handler: async ({ todoText }) => {
      handleAdd(todoText);
    },
  });

  const handleAdd = (todoText) => {
    if (task.trim() === "") return;
    setTodos([...todos, todoText]);
    setTask("");
  };

  const handleDelete = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <main className="bg-blue-100 container mx-auto p-10 my-10 rounded-lg shadow-lg max-w-2xl">
      <h1 className="font-bold text-2xl mb-6 text-center text-blue-800">
        📝 To-Do App
      </h1>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <textarea
          className="flex-1 p-3 rounded-lg border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Write your task here..."
          rows={2}
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button
          onClick={()=>handleAdd(task)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
        >
          Add
        </button>
      </div>

      {todos.length === 0 ? (
        <p className="text-gray-500 text-center">No tasks yet. Add something!</p>
      ) : (
        <ul className="space-y-3">
          {todos.map((todo, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-white p-3 rounded-lg shadow-sm"
            >
              <span className="text-gray-800">{todo}</span>
              <button
                onClick={() => handleDelete(index)}
                className="text-red-500 hover:text-red-700 font-medium"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <CopilotPopup
        instructions={"You are assisting the user as best as you can. Answer in the best way possible given the data you have."}
        labels={{
          title: "Popup Assistant",
          initial: "Need any help?",
        }}
      />
    </main>
  );
}
