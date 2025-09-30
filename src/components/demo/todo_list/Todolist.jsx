import React, { useState } from 'react'; // Importing React and the useState hook
import '../todo_list/Todolist.scss'; // Importing custom styles from a separate SCSS file

const Todolist = () => {
  const [todo, setTodo] = useState(''); // State to store the input task
  const [todos, setTodos] = useState([]); // State to store the list of tasks

  // Function to add a new task to the list
  const addTask = () => {
    if (todo.trim() === '') return; // Prevent adding empty tasks
    setTodos([...todos, { text: todo, completed: false }]); // Add new task with 'completed' set to false
    setTodo(''); // Clear the input field after adding
  };

  // Function to toggle task completion status
  const completeTask = (index) => {
    const updatedTodos = todos.map((item, i) =>
      i === index ? { ...item, completed: !item.completed } : item
    );
    setTodos(updatedTodos); // Update the task completion status
  };

  // Function to remove a task from the list
  const removeTask = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos); // Remove the task from the list
  };

  return (
    <div>
      <div className="container">
        {/* Input and Add Button */}
        <div className="item">
          <div>
            <input
              type="text"
              placeholder="Enter Task"
              value={todo}
              onChange={(e) => setTodo(e.target.value)} // Update the input field
            />
          </div>
          <div>
            <button onClick={addTask}>Add</button>
          </div>
        </div>

        {/* Task List Table */}
        <div className="item-list">
          <table>
            <thead>
              <tr>
                <th>TASK</th>
                <th>Complete</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {todos.map((item, index) => (
                <tr key={index}>
                  <td style={{ textDecoration: item.completed ? 'line-through' : 'none' }}>
                    {item.text}
                  </td>
                  <td>
                    <button onClick={() => completeTask(index)}>
                      {item.completed ? 'Undo' : 'Complete'}
                    </button>
                  </td>
                  <td>
                    <button onClick={() => removeTask(index)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Todolist;
