import React, { useState, useEffect } from "react";
import axios from "axios";

const Dashboard = ({ setAuth }) => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const getTasks = async () => {
    try {
      const response = await axios.get("http://localhost:5000/tasks", {
        headers: { token: localStorage.getItem("token") }
      });
      setTasks(response.data);
    } catch (err) { console.error(err.message); }
  };

  useEffect(() => { getTasks(); }, []);

  const onSubmitTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      await axios.post("http://localhost:5000/tasks", { title }, {
        headers: { token: localStorage.getItem("token") }
      });
      setTitle("");
      getTasks();
    } catch (err) { console.error(err.message); }
  };

  const toggleComplete = async (task) => {
    try {
      await axios.put(`http://localhost:5000/tasks/${task.id}`, 
        { title: task.title, is_completed: !task.is_completed }, 
        { headers: { token: localStorage.getItem("token") } }
      );
      getTasks();
    } catch (err) { console.error(err.message); }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`, {
        headers: { token: localStorage.getItem("token") }
      });
      setTasks(tasks.filter(task => task.id !== id));
    } catch (err) { console.error(err.message); }
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header Section */}
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">🚀 DevTask</h1>
            <p className="text-slate-500 text-sm">จัดการโปรเจกต์ของคุณ</p>
          </div>
          <button 
            onClick={() => { localStorage.removeItem("token"); setAuth(false); }}
            className="px-4 py-2 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition-colors"
          >
            Logout
          </button>
        </header>

        {/* Input Section */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-6">
          <form onSubmit={onSubmitTask} className="flex gap-3">
            <input
              type="text"
              placeholder="วันนี้จะทำอะไรดี? เช่น เขียน API, แก้ Bug..."
              className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <button className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all">
              Add
            </button>
          </form>
        </div>

        {/* Task List Section */}
        <div className="space-y-3">
          {tasks.map(task => (
            <div 
              key={task.id} 
              className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                task.is_completed ? 'bg-slate-50 border-slate-100 opacity-75' : 'bg-white border-slate-200 shadow-sm hover:border-indigo-300'
              }`}
            >
              <div className="flex items-center gap-4">
                <input 
                  type="checkbox" 
                  checked={task.is_completed}
                  onChange={() => toggleComplete(task)}
                  className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
                <span className={`text-lg font-medium ${task.is_completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                  {task.title}
                </span>
              </div>
              <button 
                onClick={() => deleteTask(task.id)}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
              >
                🗑️
              </button>
            </div>
          ))}
          
          {tasks.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-400">ยังไม่มีงานในรายการ เริ่มต้นสร้างงานแรกกันเลย!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;