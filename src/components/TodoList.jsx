import TodoItem from "./TodoItem";

function TodoList({ todos, onDelete, onToggleStatus }) {
  return (
    <div className="row g-3">
      {todos.map((todo) => (
        <div className="col-12 col-md-6 col-lg-4" key={todo.id}>
          <TodoItem
            todo={todo}
            onDelete={onDelete}
            onToggleStatus={onToggleStatus}
          />
        </div>
      ))}
    </div>
  );
}

export default TodoList;
