import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TodoForm from "../components/TodoForm";
import { createTodo } from "../services/api";

function CreateTodoPage() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleCreate = async (data) => {
    try {
      setSaving(true);
      setError("");
      await createTodo(data);
      navigate("/todos");
    } catch (err) {
      setError(err.message || "Failed to create todo");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Create Todo</h2>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}
      <TodoForm onSubmit={handleCreate} isSubmitting={saving} />
    </div>
  );
}

export default CreateTodoPage;
