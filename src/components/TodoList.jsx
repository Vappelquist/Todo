import TodoItem from "./TodoItem";
import { useState, useEffect, useRef } from "react";
import TodoInput from "./TodoInput";
import React from "react";

function TodoList() {
  const [todos, setTodos] = useState(() => {
    const savedTodo = JSON.parse(localStorage.getItem("todos"));
    // if (savedTodo) setTodos(savedTodo);
    return savedTodo || [];
  });
  const [done, setDone] = useState(() => {
    const savedDone = JSON.parse(localStorage.getItem("done"));
    // if (savedDone) setDone(savedDone);
    return savedDone || [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem("done", JSON.stringify(done));
  }, [done]);

  const addTodo = (Title, Content) => {
    setTodos([...todos, { Title, Content }]);
  };

  const moveToDone = (index) => {
    const todo = todos[index];
    setDone([...done, todo]);
    setTodos(todos.filter((_, i) => i !== index));
  };
  const moveFromDone = (index) => {
    const todo = done[index];
    setTodos([...todos, todo]);
    setDone(done.filter((_, i) => i !== index));
  };
  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index)); //
  };
  const deleteDone = (index) => {
    setDone(done.filter((_, i) => i !== index));
  };

  return (
    <div className="body-container">
      <TodoInput onAdd={addTodo} />
      <div className="lists">
        <div className="todo-list">
          <h2>Todo:</h2>
          {todos.map((todo, index) => (
            <TodoItem
              key={index}
              Title={todo.Title}
              Content={todo.Content}
              onDone={() => moveToDone(index)}
              onDelete={() => deleteTodo(index)}
            />
          ))}
        </div>
        <div className="done-list">
          <h2>Done:</h2>
          {done.map((todo, index) => (
            <TodoItem
              key={index}
              Title={todo.Title}
              Content={todo.Content}
              onDone={() => moveFromDone(index)}
              onDelete={() => deleteDone(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default TodoList;
