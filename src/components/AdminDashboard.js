import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminDashboard({ token }) {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [tab, setTab] = useState('appointments');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    axios.get('http://localhost:8080/api/admin/appointments', { headers }).then(r => setAppointments(r.data));
    axios.get('http://localhost:8080/api/admin/doctors', { headers }).then(r => setDoctors(r.data));
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      <h2 style={{ color: '#2563eb' }}>Admin Dashboard</h2>
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setTab('appointments')} style={tab === 'appointments' ? activeTab : tabBtn}>All Appointments ({appointments.length})</button>
        <button onClick={() => setTab('doctors')} style={tab === 'doctors' ? activeTab : tabBtn}>All Doctors ({doctors.length})</button>
      </div>

      {tab === 'appointments' && (
        <div style={cardStyle}>
          <h3>All Appointments</h3>
          {appointments.length === 0 && <p>No appointments yet.</p>}
          {appointments.map(a => (
            <div key={a.id} style={apptCard}>
              <p><b>Patient:</b> {a.patient?.name} | <b>Doctor:</b> {a.doctor?.name}</p>
              <p><b>Date:</b> {a.appointmentDate} at {a.appointmentTime}</p>
              <p><b>Symptoms:</b> {a.symptoms}</p>
              <p><b>Status:</b> <span style={{ color: a.status === 'APPROVED' ? 'green' : a.status === 'REJECTED' ? 'red' : 'orange' }}>{a.status}</span></p>
            </div>
          ))}
        </div>
      )}

      {tab === 'doctors' && (
        <div style={cardStyle}>
          <h3>All Doctors</h3>
          {doctors.length === 0 && <p>No doctors registered yet.</p>}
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
const apptCard = { background: '#f8fafc', padding: 15, borderRadius: 8, marginBottom: 10, borderLeft: '4px solid #2563eb' };
const tabBtn = { padding: '10px 20px', marginRight: 10, background: '#e2e8f0', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 14 };
const activeTab = { ...tabBtn, background: '#2563eb', color: 'white' };

export default AdminDashboard;
