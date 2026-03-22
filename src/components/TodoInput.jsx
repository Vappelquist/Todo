import { useState } from "react";
import TodoItem from "./TodoItem";
import TodoList from "./TodoList";
import "../App.css";

function TodoInput({ onAdd }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const Submit = () => {
    onAdd(title, content);
    setTitle("");
    setContent("");
  };

  return (
    <div className="input-container">
      <div className="Input">
        <h2>Title:</h2>
        <input
          className="title-input"
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <h3>Content</h3>
        <form>
          <input
            className="content-input"
            type="text"
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </form>
        <button onClick={Submit}>Submit</button>
      </div>
    </div>
  );
}
export default TodoInput;
