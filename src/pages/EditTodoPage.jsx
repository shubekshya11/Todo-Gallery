import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import TodoForm from "../components/TodoForm";
import { fetchTodoById, updateTodo } from "../services/api";
import Loader from "../components/Loader";

function EditTodoPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const numericId = Number(id);
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadTodo = async () => {
      try {
        const data = await fetchTodoById(numericId);
        setTodo(data);
      } catch (err) {
        setError(err.message || "Failed to load todo");
      } finally {
        setLoading(false);
      }
    };

    loadTodo();
  }, [numericId]);

  const handleUpdate = async (data) => {
    try {
      setSaving(true);
      setError("");
      await updateTodo(numericId, data);
      navigate("/todos");
    } catch (err) {
      setError(err.message || "Failed to update todo");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;
  if (error) return <div className="container py-4"><div className="alert alert-danger">{error}</div></div>;
  if (!todo) return <div className="container py-4"><div className="alert alert-warning">Todo not found.</div></div>;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Edit Todo</h2>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}
      <TodoForm initialData={todo} onSubmit={handleUpdate} isSubmitting={saving} />
    </div>
  );
}

export default EditTodoPage;
