import React, { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import PatientDashboard from './components/PatientDashboard';
import DoctorDashboard from './components/DoctorDashboard';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [page, setPage] = useState('login');
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    if (userData.role === 'PATIENT') setPage('patient');
    else if (userData.role === 'DOCTOR') setPage('doctor');
    else if (userData.role === 'ADMIN') setPage('admin');
  };

  const handleLogout = () => {
    setUser(null);
    setPage('login');
    localStorage.removeItem('token');
  };

  return (
    <div style={{ fontFamily: 'Arial', minHeight: '100vh', background: '#f0f4f8' }}>
      <nav style={{ background: '#2563eb', padding: '15px 30px', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>🏥 Doctor Appointment System</h2>
        <div>
          {!user && <button onClick={() => setPage('login')} style={btnStyle}>Login</button>}
          {!user && <button onClick={() => setPage('register')} style={btnStyle}>Register</button>}
          {user && <span style={{ marginRight: 20 }}>Welcome, {user.name}</span>}
          {user && <button onClick={handleLogout} style={btnStyle}>Logout</button>}
        </div>
      </nav>
      <div style={{ padding: '30px' }}>
        {page === 'login' && <Login onLogin={handleLogin} />}
        {page === 'register' && <Register onRegister={() => setPage('login')} />}
        {page === 'patient' && <PatientDashboard token={user?.token} />}
        {page === 'doctor' && <DoctorDashboard token={user?.token} />}
        {page === 'admin' && <AdminDashboard token={user?.token} />}
      </div>
    </div>
  );
}

const btnStyle = { marginLeft: 10, padding: '8px 16px', background: 'white', color: '#2563eb', border: 'none', borderRadius: 6, cursor: 'pointer', fontWeight: 'bold' };

export default App;
