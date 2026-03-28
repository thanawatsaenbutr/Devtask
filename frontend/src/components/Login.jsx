import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Login = ({ setAuth }) => {
  const [inputs, setInputs] = useState({ username: "", password: "" });
  const { username, password } = inputs;

  const onChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const onSubmitForm = async (e) => {
    e.preventDefault();
    try {
      const body = { username, password };
      // ยิง API ไปที่ Backend เพื่อล็อกอิน
      const response = await axios.post("http://localhost:5000/auth/login", body);
      
      // ถ้าสำเร็จ เก็บ Token
      localStorage.setItem("token", response.data.token);
      setAuth(true); 
      
    } catch (err) {
      console.error(err.response.data);
      alert(err.response.data); // แจ้งเตือนรหัสผิด
    }
  };

// ตัวอย่างบางส่วนใน Login.jsx
return (
  <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
    <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100">
      <h2 className="text-3xl font-bold text-center text-slate-800 mb-2">Welcome Back</h2>
      <p className="text-center text-slate-500 mb-8">Login to your DevTask account</p>
      
      <form onSubmit={onSubmitForm} className="space-y-4">
        <input 
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" 
          type="text" name="username" placeholder="Username" value={username} onChange={onChange} 
        />
        <input 
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" 
          type="password" name="password" placeholder="Password" value={password} onChange={onChange} 
        />
        <button className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
          Login
        </button>
      </form>
      
      <div className="mt-6 text-center">
        <Link to="/register" className="text-indigo-600 font-medium hover:underline">Create an account</Link>
      </div>
    </div>
  </div>
);
};

export default Login;