import React, { useState } from 'react';
import { useTodos } from '../hooks/useTodos';
import "./css/taskmanager.css";

const Taskmanager = () => {
  const [todo, setTodo] = useState('');
  const [status, setStatus] = useState(false);
  const { todos, loading, error, addTodo, updateTodo, deleteTodo } = useTodos();

  const handleAddTodo = async () => {
    if (!todo.trim()) return;
    
    const success = await addTodo(todo);
    if (success) {
      setTodo('');
      setStatus(true);
      setTimeout(() => setStatus(false), 3000);
    }
  };

  const handleEditTodo = async (id) => {
    const newTodo = prompt('Edit todo:');
    if (!newTodo || !newTodo.trim()) return;
    await updateTodo(id, newTodo);
  };

  const handleDeleteTodo = async (id) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      await deleteTodo(id);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className='todolist'>
      <h1>Task Manager</h1>
      
      <div className='box'>
        <input 
          className='inputbox' 
          placeholder="Enter your todo" 
          value={todo} 
          onChange={(e) => setTodo(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()}
        />
        <button className='but' onClick={handleAddTodo}>Add</button>
      </div>

      {status && (
        <div className='alert'>
          Task added successfully!
        </div>
      )}

      <div className='todo-container'>
        {todos.length === 0 ? (
          <p className='no-todos'>No tasks yet.</p>
        ) : (
          todos.map((item) => (
            <div key={item._id} className='todo-item'>
              <input type='checkbox' className='todo-checkbox' />
              <span className='todo-text'>{item.todo}</span>
              <div className='todo-actions'>
                <button className='edit-btn' onClick={() => handleEditTodo(item._id)}>Update</button>
                <button className='delete-btn' onClick={() => handleDeleteTodo(item._id)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Taskmanager;