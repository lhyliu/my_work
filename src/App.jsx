import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import CalendarPage from './pages/CalendarPage';
import BottomControlBar from './components/BottomControlBar';
import './index.css';

const API_URL = 'http://localhost:3001/api/todos';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setTodos(data);
      } catch (error) {
        console.error('Error loading todos:', error);
      }
    };
    loadTodos();
  }, []);

  const getFormattedDate = (date) => {
    return `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getDate()).padStart(2, '0')}`;
  };

  const addTodo = async (text) => {
    if (!text.trim()) return;
    const now = new Date();
    const newTodo = {
      text,
      completed: 0,
      timestamp: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      createdDate: getFormattedDate(now)
    };

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTodo)
      });
      const savedTodo = await response.json();
      setTodos([...todos, savedTodo]);
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const toggleTodo = async (id) => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    const now = new Date();
    const updatedCompleted = !todo.completed;
    const updatedCompletedDate = updatedCompleted ? getFormattedDate(now) : null;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          completed: updatedCompleted ? 1 : 0,
          completedDate: updatedCompletedDate
        })
      });
      const updatedTodo = await response.json();
      setTodos(todos.map(t => t.id === id ? updatedTodo : t));
    } catch (error) {
      console.error('Error toggling todo:', error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });
      setTodos(todos.filter(t => t.id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  return (
    <div className="app-container" style={{ width: '100%', maxWidth: '500px', height: '90vh', display: 'flex', flexDirection: 'column', paddingBottom: '60px' }}>
      <AnimatePresence mode="wait">
        {currentPage === 'home' ? (
          <HomePage
            key="home"
            todos={todos}
            onAdd={addTodo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        ) : (
          <CalendarPage
            key="calendar"
            todos={todos}
          />
        )}
      </AnimatePresence>

      <BottomControlBar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onAdd={addTodo}
      />


    </div>
  );
};

export default App;