import { Link } from "react-router-dom";

function TodoItem({ todo, onDelete, onToggleStatus }) {
  const isCompleted = todo.status === "completed";

  return (
    <div className="card h-100 shadow-sm">
      {todo.image && (
        <img
          src={todo.image}
          alt={todo.title}
          className="card-img-top object-fit-cover"
          style={{ maxHeight: "180px" }}
        />
      )}
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5 className="card-title mb-0">{todo.title}</h5>
          <span
            className={`badge ${isCompleted ? "bg-success" : "bg-warning text-dark"}`}
          >
            {isCompleted ? "Completed" : "Pending"}
          </span>
        </div>
        {todo.description && (
          <p className="card-text text-muted small flex-grow-1">{todo.description}</p>
        )}
        <div className="d-flex gap-2 mt-auto">
          <Link className="btn btn-outline-primary btn-sm" to={`/todos/${todo.id}/edit`}>
            Edit
          </Link>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={() => onDelete(todo.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;
