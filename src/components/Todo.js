import { useState } from "react";

function Todo() {
  const [todos, setTodos] = useState([
    "Go for a run ",
    "Learn React ",
    "Join my meeting with Amani",
    "Pilates",
  ]);

  return (
    <div>
      <h1>My To-Do List</h1>
      <ul>
        {todos.map((todo) => {
          return <li>{todo}</li>;
        })}
      </ul>
    </div>
  );
}

export default Todo;
