function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <li style={{ display: "flex", gap: "10px", marginBottom: "8px" }}>
      <span
        onClick={() => toggleTodo(todo.id)}
        style={{
          cursor: "pointer",
          textDecoration: todo.completed ? "line-through" : "none",
        }}
      >
        {todo.text}
      </span>
      <button onClick={() => deleteTodo(todo.id)}>Удалить</button>
    </li>
  );
}

export default TodoItem;
