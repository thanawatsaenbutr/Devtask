import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Register = ({ setAuth }) => {
  const [inputs, setInputs] = useState({ username: "", password: "" });
  const { username, password } = inputs;

  const onChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const onSubmitForm = async (e) => {
    e.preventDefault();
    try {
      const body = { username, password };
      const response = await axios.post("http://localhost:5000/auth/register", body);
      localStorage.setItem("token", response.data.token);
      setAuth(true);
    } catch (err) {
      console.error(err.response.data);
      alert(err.response.data);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md border border-slate-100">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="inline-block p-3 bg-indigo-50 rounded-2xl mb-4">
            <span className="text-3xl">🚀</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Create Account</h2>
          <p className="text-slate-500">เริ่มต้นจัดการโปรเจกต์กับ DevTask</p>
        </div>

        {/* Form Section */}
        <form onSubmit={onSubmitForm} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1 ml-1">Username</label>
            <input 
              type="text" 
              name="username" 
              placeholder="ตั้งชื่อผู้ใช้งานของคุณ" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-slate-50/50"
              value={username} 
              onChange={onChange} 
              required 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1 ml-1">Password</label>
            <input 
              type="password" 
              name="password" 
              placeholder="รหัสผ่าน (6 ตัวขึ้นไป)" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-slate-50/50"
              value={password} 
              onChange={onChange} 
              required 
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-3.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 active:scale-[0.98] transition-all shadow-lg shadow-indigo-200 mt-2"
          >
            Create Account
          </button>
        </form>

        {/* Footer Link */}
        <div className="mt-8 text-center border-t border-slate-100 pt-6">
          <p className="text-slate-500">
            มีบัญชีอยู่แล้ว?{" "}
            <Link to="/login" className="text-indigo-600 font-semibold hover:text-indigo-700 hover:underline">
              ล็อกอินที่นี่
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Register;