
import { useState, useEffect } from "react";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load todos from localStorage
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }

    setIsLoaded(true);
  }, []);

  // Save todos whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos, isLoaded]);

  // Add Todo
  const addTodo = () => {
    if (todo.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      task: todo.trim(),
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
    setTodo("");
  };

  // Toggle Todo
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  // Delete Todo
  const deleteTodo = (id) => {
    setTodos((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // Todo Statistics
  const totalTodos = todos.length;

  const completedTodos = todos.filter(
    (item) => item.completed
  ).length;

  const pendingTodos = totalTodos - completedTodos;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">

      <div className="bg-white w-full max-w-lg rounded-2xl shadow-lg p-6">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-center mb-6">
          My Todo App
        </h1>

        {/* Statistics */}
        <div className="grid grid-cols-3 gap-3 mb-6">

          <div className="bg-blue-50 p-3 rounded-lg text-center">
            <h2 className="text-2xl font-bold text-blue-600">
              {totalTodos}
            </h2>
            <p className="text-sm text-gray-600">Total</p>
          </div>

          <div className="bg-green-50 p-3 rounded-lg text-center">
            <h2 className="text-2xl font-bold text-green-600">
              {completedTodos}
            </h2>
            <p className="text-sm text-gray-600">Completed</p>
          </div>

          <div className="bg-orange-50 p-3 rounded-lg text-center">
            <h2 className="text-2xl font-bold text-orange-600">
              {pendingTodos}
            </h2>
            <p className="text-sm text-gray-600">Pending</p>
          </div>

        </div>

        {/* Input Section */}
        <div className="flex gap-2">

          <input
            type="text"
            placeholder="Enter your task..."
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTodo();
            }}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={addTodo}
            className="bg-blue-600 text-white px-5 rounded-lg hover:bg-blue-700"
          >
            Add
          </button>

        </div>

        {/* Todo List */}
        <div className="mt-6 space-y-3">

          {todos.length === 0 ? (
            <p className="text-center text-gray-400 py-6">
              No todos yet. Add your first task!
            </p>
          ) : (

            todos.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
              >

                <span
                  onClick={() => toggleTodo(item.id)}
                  className={`cursor-pointer flex-1 ${
                    item.completed
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }`}
                >
                  {item.task}
                </span>

                <button
                  onClick={() => deleteTodo(item.id)}
                  className="text-red-500 hover:text-red-700 font-medium ml-3"
                >
                  Delete
                </button>

              </div>
            ))

          )}

        </div>

      </div>

    </div>
  );
}

export default App;
