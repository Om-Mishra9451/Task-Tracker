'use client';
import { useState, useEffect } from 'react';
import Header from '../components/Header';
import TaskStats from '../components/TaskStats';
import TaskForm from '../components/TaskForm';
import FilterButtons from '../components/FilterButtons';
import TaskList from '../components/TaskList';

export default function Home() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Learn Next.js Components',
      description: 'Complete the assignment on components and state.',
      completed: false,
      priority: 'High',
    },
    {
      id: 2,
      title: 'Explore Open Source Repositories',
      description: 'Find 3 repositories related to your domain.',
      completed: true,
      priority: 'Medium',
    },
  ]);
  const [filter, setFilter] = useState('All');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (e) {
        console.error('Error reading localStorage:', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const handleAddTask = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggleStatus = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'Pending') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  });

  return (
    <main className="app-container">
      <Header />
      <TaskStats tasks={tasks} />
      <FilterButtons currentFilter={filter} onFilterChange={setFilter} />
      <TaskList
        tasks={filteredTasks}
        onToggleStatus={handleToggleStatus}
        onDeleteTask={handleDeleteTask}
      />
      <TaskForm onAddTask={handleAddTask} />
    </main>
  );
}