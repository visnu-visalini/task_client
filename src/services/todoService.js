import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/tasks';

export const todoService = {
  getAllTodos: async () => {
    const response = await axios.get(`${API_BASE_URL}/gettodo`);
    return response.data;
  },
  addTodo: async (todoText) => {
    const response = await axios.post(`${API_BASE_URL}/addtodo`, { todo: todoText });
    return response.data;
  },
  updateTodo: async (id, todoText) => {
    const response = await axios.put(`${API_BASE_URL}/updatetodo/${id}`, { todo: todoText });
    return response.data;
  }, 
  deleteTodo: async (id) => {
    const response = await axios.delete(`${API_BASE_URL}/deletetodo/${id}`);
    return response.data;
  }
};