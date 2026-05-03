import React, { useState } from 'react';
import axios from 'axios';

function Register({ onRegister }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'PATIENT', phone: '', age: '', address: '', specialization: '', availableDays: '', availableTime: '' });
  const [msg, setMsg] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/auth/register', form);
      setMsg('Registered successfully! Please login.');
      setTimeout(onRegister, 2000);
    } catch (err) {
      setMsg('Registration failed. Email may already exist.');
    }
  };

  return (
    <div style={cardStyle}>
      <h2 style={{ color: '#2563eb' }}>Register</h2>
      {msg && <p style={{ color: 'green' }}>{msg}</p>}
      <form onSubmit={handleSubmit}>
        <input style={inputStyle} name="name" placeholder="Full Name" onChange={handleChange} required />
        <input style={inputStyle} name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <input style={inputStyle} name="password" type="password" placeholder="Password" onChange={handleChange} required />
        <input style={inputStyle} name="phone" placeholder="Phone" onChange={handleChange} required />
        <select style={inputStyle} name="role" onChange={handleChange}>
          <option value="PATIENT">Patient</option>
          <option value="DOCTOR">Doctor</option>
        </select>
        {form.role === 'PATIENT' && <>
          <input style={inputStyle} name="age" type="number" placeholder="Age" onChange={handleChange} required />
          <input style={inputStyle} name="address" placeholder="Address" onChange={handleChange} required />
        </>}
        {form.role === 'DOCTOR' && <>
          <input style={inputStyle} name="specialization" placeholder="Specialization" onChange={handleChange} required />
          <input style={inputStyle} name="availableDays" placeholder="Available Days (e.g. Mon-Fri)" onChange={handleChange} required />
          <input style={inputStyle} name="availableTime" placeholder="Available Time (e.g. 9AM-5PM)" onChange={handleChange} required />
        </>}
        <button style={submitBtn} type="submit">Register</button>
      </form>
    </div>
  );
}

const cardStyle = { background: 'white', padding: 40, borderRadius: 12, maxWidth: 400, margin: '0 auto', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' };
const inputStyle = { display: 'block', width: '100%', padding: 12, margin: '10px 0', borderRadius: 8, border: '1px solid #ddd', fontSize: 16, boxSizing: 'border-box' };
const submitBtn = { width: '100%', padding: 12, background: '#2563eb', color: 'white', border: 'none', borderRadius: 8, fontSize: 16, cursor: 'pointer', marginTop: 10 };

export default Register;
