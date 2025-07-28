import { useContext } from "react";
import { TodayContext } from "../../contexts/TodayContext";

function TodoItem({ todo }) {
  const { todos, dispetch } = useContext(TodayContext);
  return (
    <div>
      <span
        style={{ textDecoration: todo.completed ? "line-through" : "none" }}
        onClick={() => dispetch({ type: "toggle", payload: todo.id })}
      >
        {todo.text}
      </span>

      <button onClick={() => dispetch({ type: "delete", payload: todo.id })}>
        삭제
      </button>
    </div>
  );
}

export default TodoItem;
