import { useEffect, useState } from "react";
import { imageService } from "../services/imageService";

function TodoForm({ initialData, onSubmit, isSubmitting }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || "");
      setDescription(initialData.description || "");
      setStatus(initialData.status || "pending");
      setImage(initialData.image || "");
    }
  }, [initialData]);

  const handleImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      imageService.validateImage(file);
      const base64 = await imageService.convertToBase64(file);
      setImage(base64);
      setError("");
    } catch (err) {
      setError(err.message || "Invalid image file");
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    setError("");
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      status,
      image,
    });
  };

  return (
    <form className="card shadow-sm" onSubmit={submit}>
      <div className="card-body">
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            type="text"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Status</label>
          <select
            className="form-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Image (optional)</label>
          <input
            type="file"
            className="form-control"
            accept="image/*"
            onChange={handleImage}
          />
          {image && (
            <img
              src={image}
              alt="Preview"
              className="img-fluid rounded mt-2"
              style={{ maxHeight: "180px" }}
            />
          )}
        </div>
        <div className="d-flex justify-content-end gap-2">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : "Save Todo"}
          </button>
        </div>
      </div>
    </form>
  );
}

export default TodoForm;
