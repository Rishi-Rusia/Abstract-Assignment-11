import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Finish React project" },
    { id: 2, text: "Go for a 30-min walk" },
    { id: 3, text: "Read 10 pages of a book" },
  ]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  const addTodo = () => {
    if (!input.trim()) return;
    if (editId !== null) {
      setTodos(
        todos.map((t) => (t.id === editId ? { ...t, text: input } : t))
      );
      setEditId(null);
    } else {
      setTodos([...todos, { id: Date.now(), text: input }]);
    }
    setInput("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const editTodo = (todo) => {
    setInput(todo.text);
    setEditId(todo.id);
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#31326F" }}
    >
      {/* Navbar */}
      <nav
        className="px-6 py-4 shadow-lg"
        style={{ backgroundColor: "#4FB7B3" }}
      >
        <h1 className="text-3xl text-white font-bold">My Todos</h1>
      </nav>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div
          className="w-full max-w-md rounded-2xl shadow-xl p-6"
          style={{ backgroundColor: "#A8FBD3" }}
        >
          <h2
            className="text-2xl font-bold mb-6 text-center"
            style={{ color: "#31326F" }}
          >
            Todo List
          </h2>

          {/* Input + Button */}
          <div className="flex gap-2 mb-6">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 p-2 rounded-lg focus:outline-none border"
              style={{
                borderColor: "#637AB9",
                backgroundColor: "white",
                color: "#31326F",
              }}
              placeholder="Enter a todo..."
            />
            <button
              onClick={addTodo}
              className="px-4 py-2 font-semibold rounded-lg transition-transform hover:scale-105"
              style={{
                backgroundColor: "#4FB7B3",
                color: "white",
              }}
            >
              {editId !== null ? "Update" : "Add"}
            </button>
          </div>

          {/* Todos */}
          <ul className="space-y-3">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex justify-between items-center px-3 py-2 rounded-lg shadow-sm transition-transform hover:scale-[1.02]"
                style={{ backgroundColor: "#637AB9", color: "white" }}
              >
                <span>{todo.text}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => editTodo(todo)}
                    className="px-3 py-1 rounded font-medium transition-colors"
                    style={{
                      backgroundColor: "#A8FBD3",
                      color: "#31326F",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="px-3 py-1 rounded font-medium transition-colors"
                    style={{
                      backgroundColor: "#31326F",
                      color: "white",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
