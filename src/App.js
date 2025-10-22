import React, { useState,useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginSignUpPage from './pages/LoginSignUpPage';
import MapPage from './pages/MapPage';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    setIsLoggedIn(!!token); // 토큰 존재하면 로그인 상태로 간주
  }, []);

  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<MapPage isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/login" element={<LoginSignUpPage setIsLoggedIn={setIsLoggedIn} />} />
          
        </Routes>
      </Router>

      <ToastContainer
        position="top-right" // 알림 위치
        autoClose={1500}     // 자동으로 닫히는 시간 (3초)
        hideProgressBar={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default App;
