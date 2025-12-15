import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchTodos, deleteTodo, updateTodo } from "../services/api";
import TodoList from "../components/TodoList";
import Loader from "../components/Loader";

function TodoListPage() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const data = await fetchTodos();
        setTodos(data);
      } catch (err) {
        setError(err.message || "Failed to load todos");
      } finally {
        setLoading(false);
      }
    };

    loadTodos();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this todo?"
    );
    if (!confirmed) return;
    await deleteTodo(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const handleToggleStatus = async (id) => {
    const current = todos.find((t) => t.id === id);
    if (!current) return;
    const nextStatus = current.status === "completed" ? "pending" : "completed";
    const updated = await updateTodo(id, { ...current, status: nextStatus });
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updated } : t))
    );
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Todo Gallery</h2>
        <Link className="btn btn-primary" to="/todos/create">
          Create Todo
        </Link>
      </div>

      {loading && <Loader />}
      {error && <div className="alert alert-danger">{error}</div>}
      {!loading && !error && todos.length === 0 && (
        <div className="alert alert-info">No todos found. Create your first one!</div>
      )}

      {!loading && !error && todos.length > 0 && (
        <TodoList
          todos={todos}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
        />
      )}
    </div>
  );
}

export default TodoListPage;
