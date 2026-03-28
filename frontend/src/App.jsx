import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

function App() {
  // สร้าง State เพื่อเช็คว่า User ล็อกอินหรือยัง
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // ฟังก์ชันสำหรับอัปเดตสถานะการล็อกอิน
  const setAuth = (boolean) => {
    setIsAuthenticated(boolean);
  };

  // ตรวจสอบ Token เมื่อรีเฟรชหน้าเว็บ
  useEffect(() => {
    const checkAuthenticated = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      } catch (err) {
        console.error(err.message);
      }
    };
    
    checkAuthenticated();
  }, []);

  return (
    <Router>
      <div className="container">
        <Routes>
          {/* หน้า Login: ถ้าล็อกอินแล้วให้เด้งไป Dashboard แต่ถ้ายังให้อยู่หน้า Login */}
          <Route 
            path="/login" 
            element={!isAuthenticated ? <Login setAuth={setAuth} /> : <Navigate to="/dashboard" />} 
          />
          
          {/* หน้า Register: ถ้าล็อกอินแล้วให้เด้งไป Login (หรือ Dashboard) แต่ถ้ายังให้อยู่หน้า Register */}
          <Route 
            path="/register" 
            element={!isAuthenticated ? <Register setAuth={setAuth} /> : <Navigate to="/login" />} 
          />
          
          {/* หน้า Dashboard: ถ้าล็อกอินแล้วให้เข้าได้ ถ้ายังให้เด้งไปหน้า Login */}
          <Route 
            path="/dashboard" 
            element={isAuthenticated ? <Dashboard setAuth={setAuth} /> : <Navigate to="/login" />} 
          />
          
          {/* Default Route: เข้ามาเว็บครั้งแรกให้ไปหน้า Login */}
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;