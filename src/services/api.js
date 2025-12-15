const STORAGE_KEY = "todos";
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const readTodos = () => JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
const persistTodos = (todos) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));

export const fetchTodos = async () => {
  await delay(300);
  const todos = readTodos();
  return todos;
};

export const fetchTodoById = async (id) => {
  await delay(200);
  const todos = readTodos();
  const todo = todos.find((t) => t.id === id);
  if (!todo) {
    throw new Error("Todo not found");
  }
  return todo;
};

export const createTodo = async (todo) => {
  await delay(200);
  const todos = readTodos();
  const newTodo = { id: Date.now(), ...todo };
  persistTodos([...todos, newTodo]);
  return newTodo;
};

export const updateTodo = async (id, updatedFields) => {
  await delay(200);
  const todos = readTodos();
  const updatedTodos = todos.map((t) =>
    t.id === id ? { ...t, ...updatedFields } : t
  );
  persistTodos(updatedTodos);
  const updated = updatedTodos.find((t) => t.id === id);
  if (!updated) {
    throw new Error("Todo not found");
  }
  return updated;
};

export const deleteTodo = async (id) => {
  await delay(200);
  const todos = readTodos();
  persistTodos(todos.filter((t) => t.id !== id));
};
