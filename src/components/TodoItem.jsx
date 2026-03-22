import React from "react";
import TodoList from "./TodoList";
import TodoInput from "./TodoInput";

function TodoItem({ Title, Content, onDone, onDelete }) {
  return (
    <>
      <div className="TodoCard">
        <h3>{Title}</h3>
        <p>{Content}</p>
      </div>
      <div className="card-buttons">
        <button className="done-button" onClick={onDone}>
          <p>Done!</p>
        </button>
        <button className="remove-button" onClick={onDelete}>
          <p>Remove</p>
        </button>
      </div>
    </>
  );
}

export default TodoItem;
