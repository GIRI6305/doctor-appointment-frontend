import React, { useState, useEffect } from 'react';
import axios from 'axios';

function PatientDashboard({ token }) {
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({ doctorId: '', appointmentDate: '', appointmentTime: '', symptoms: '' });
  const [msg, setMsg] = useState('');
  const [tab, setTab] = useState('book');

  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    axios.get('http://localhost:8080/api/patient/doctors', { headers }).then(r => setDoctors(r.data));
    axios.get('http://localhost:8080/api/patient/appointments', { headers }).then(r => setAppointments(r.data));
  }, []);

  const bookAppointment = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/patient/book', form, { headers });
      setMsg('Appointment booked successfully!');
      const res = await axios.get('http://localhost:8080/api/patient/appointments', { headers });
      setAppointments(res.data);
    } catch (err) { setMsg('Booking failed.'); }
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      <h2 style={{ color: '#2563eb' }}>Patient Dashboard</h2>
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setTab('book')} style={tab === 'book' ? activeTab : tabBtn}>Book Appointment</button>
        <button onClick={() => setTab('my')} style={tab === 'my' ? activeTab : tabBtn}>My Appointments</button>
        <button onClick={() => setTab('doctors')} style={tab === 'doctors' ? activeTab : tabBtn}>View Doctors</button>
      </div>

      {tab === 'book' && (
        <div style={cardStyle}>
          <h3>Book an Appointment</h3>
          {msg && <p style={{ color: 'green' }}>{msg}</p>}
          <form onSubmit={bookAppointment}>
            <select style={inputStyle} onChange={e => setForm({ ...form, doctorId: e.target.value })} required>
              <option value="">Select Doctor</option>
              {doctors.map(d => <option key={d.id} value={d.id}>{d.name} - {d.specialization}</option>)}
            </select>
            <input style={inputStyle} type="date" onChange={e => setForm({ ...form, appointmentDate: e.target.value })} required />
            <input style={inputStyle} type="time" onChange={e => setForm({ ...form, appointmentTime: e.target.value })} required />
            <textarea style={inputStyle} placeholder="Describe your symptoms" onChange={e => setForm({ ...form, symptoms: e.target.value })} required />
            <button style={submitBtn} type="submit">Book Appointment</button>
          </form>
        </div>
      )}

      {tab === 'my' && (
        <div style={cardStyle}>
          <h3>My Appointments</h3>
          {appointments.length === 0 && <p>No appointments yet.</p>}
          {appointments.map(a => (
            <div key={a.id} style={apptCard}>
              <p><b>Doctor:</b> {a.doctor?.name} ({a.doctor?.specialization})</p>
              <p><b>Date:</b> {a.appointmentDate} at {a.appointmentTime}</p>
              <p><b>Symptoms:</b> {a.symptoms}</p>
              <p><b>Status:</b> <span style={{ color: a.status === 'APPROVED' ? 'green' : a.status === 'REJECTED' ? 'red' : 'orange' }}>{a.status}</span></p>
            </div>
          ))}
        </div>
      )}

      {tab === 'doctors' && (
        <div style={cardStyle}>
          <h3>Available Doctors</h3>
          {doctors.map(d => (
            <div key={d.id} style={apptCard}>
              <p><b>Name:</b> {d.name}</p>
              <p><b>Specialization:</b> {d.specialization}</p>
              <p><b>Available:</b> {d.availableDays} | {d.availableTime}</p>
              <p><b>Phone:</b> {d.phone}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const cardStyle = { background: 'white', padding: 30, borderRadius: 12, boxShadow: '0 4px 20px rgba(0,0,0,0.1)' };
const inputStyle = { display: 'block', width: '100%', padding: 12, margin: '10px 0', borderRadius: 8, border: '1px solid #ddd', fontSize: 16, boxSizing: 'border-box' };
const submitBtn = { padding: '12px 30px', background: '#2563eb', color: 'white', border: 'none', borderRadius: 8, fontSize: 16, cursor: 'pointer' };
const apptCard = { background: '#f8fafc', padding: 15, borderRadius: 8, marginBottom: 10, borderLeft: '4px solid #2563eb' };
const tabBtn = { padding: '10px 20px', marginRight: 10, background: '#e2e8f0', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 14 };
const activeTab = { ...tabBtn, background: '#2563eb', color: 'white' };

export default PatientDashboard;
