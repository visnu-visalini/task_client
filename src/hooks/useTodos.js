import { useState, useEffect } from 'react';
import { todoService } from '../services/todoService';

export const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const data = await todoService.getAllTodos();
      setTodos(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch todos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (todoText) => {
    try {
      await todoService.addTodo(todoText);
      await fetchTodos();
      return true;
    } catch (err) {
      setError('Failed to add todo');
      console.error(err);
      return false;
    }
  };

  const updateTodo = async (id, todoText) => {
    try {
      await todoService.updateTodo(id, todoText);
      await fetchTodos();
      return true;
    } catch (err) {
      setError('Failed to update todo');
      console.error(err);
      return false;
    }
  };

  const deleteTodo = async (id) => {
    try {
      await todoService.deleteTodo(id);
      await fetchTodos();
      return true;
    } catch (err) {
      setError('Failed to delete todo');
      console.error(err);
      return false;
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return {
    todos,
    loading,
    error,
    addTodo,
    updateTodo,
    deleteTodo,
    refetch: fetchTodos
  };
};