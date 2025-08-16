import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
const App = () => {
  const [form, setForm] = useState({ title: '', desc: '' });
  const [todo, setTodo] = useState([]);
  
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  const API_URL = 'https://todo-bakend-production.up.railway.app/todos';

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getTodos = async () => {
    try {
      const res = await axios.get(API_URL);
      setTodo(res.data);
    } catch (err) {
      console.log('Error fetching todos:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.desc) return alert('Please fill both fields');

    try {
      if (isEdit) {
        await axios.put(`${API_URL}/${editId}`, form);
        setIsEdit(false);
        setEditId(null);
      } else {
        await axios.post(API_URL, form);
      }
      setForm({ title: '', desc: '' });
      getTodos();
    } catch (err) {
      console.log('Error saving todo:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      getTodos();
    } catch (err) {
      console.log('Error deleting todo:', err);
    }
  };

  const handleUpdate = (id) => {
    const toEdit = todo.find((item) => item._id === id);
    setForm({ title: toEdit.title, desc: toEdit.desc });
    setIsEdit(true);
    setEditId(id);
  };

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Todos App</h1>
      <form onSubmit={handleSubmit}>
        Enter The Title:<input
          type="text"
          name="title"
          placeholder="Enter Title"
          value={form.title}
          onChange={handleChange}
        /><br />
          Enter The Desc:<input
          type="text"
          name="desc"
          placeholder="Enter Description"
          value={form.desc}
          onChange={handleChange}
        /><br />
        <button type="submit" id="save">{isEdit ? 'Update Todo' : 'Save Todo'}</button>
      </form>

      {todo.length > 0 ? (
        todo.map((item) => (
          <div key={item._id} style={{ border: '1px solid black', margin: '10px', padding: '10px' }}>
            <h3>Title:{item.title}</h3>
            <p>Description:{item.desc}</p>
            <button onClick={() => handleUpdate(item._id)} id="edit">Edit</button>
            <button onClick={() => handleDelete(item._id)} id="delete">Delete</button>
          </div>
        ))
      ) : (
        <p>No Todos Yet</p>
      )}
    </div>
  );
};

export default App;
