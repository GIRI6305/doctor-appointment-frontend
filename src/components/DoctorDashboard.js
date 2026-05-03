import React, { useState, useEffect } from 'react';
import axios from 'axios';

function DoctorDashboard({ token }) {
  const [appointments, setAppointments] = useState([]);
  const [msg, setMsg] = useState('');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    axios.get('http://localhost:8080/api/doctor/appointments', { headers }).then(r => setAppointments(r.data));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:8080/api/doctor/appointments/${id}/status?status=${status}`, {}, { headers });
      setMsg(`Appointment ${status}`);
      const res = await axios.get('http://localhost:8080/api/doctor/appointments', { headers });
      setAppointments(res.data);
    } catch (err) { setMsg('Update failed.'); }
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      <h2 style={{ color: '#2563eb' }}>Doctor Dashboard</h2>
      {msg && <p style={{ color: 'green' }}>{msg}</p>}
      <div style={cardStyle}>
        <h3>My Appointments</h3>
        {appointments.length === 0 && <p>No appointments yet.</p>}
        {appointments.map(a => (
          <div key={a.id} style={apptCard}>
            <p><b>Patient:</b> {a.patient?.name}</p>
            <p><b>Date:</b> {a.appointmentDate} at {a.appointmentTime}</p>
            <p><b>Symptoms:</b> {a.symptoms}</p>
            <p><b>Status:</b> <span style={{ color: a.status === 'APPROVED' ? 'green' : a.status === 'REJECTED' ? 'red' : 'orange' }}>{a.status}</span></p>
            {a.status === 'PENDING' && (
              <div>
                <button onClick={() => updateStatus(a.id, 'APPROVED')} style={{ ...actionBtn, background: 'green' }}>Approve</button>
                <button onClick={() => updateStatus(a.id, 'REJECTED')} style={{ ...actionBtn, background: 'red' }}>Reject</button>
              </div>
            )}
            {a.status === 'APPROVED' && (
              <button onClick={() => updateStatus(a.id, 'COMPLETED')} style={{ ...actionBtn, background: '#7c3aed' }}>Mark Completed</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const cardStyle = { background: 'white', padding: 30, borderRadius: 12, boxShadow: '0 4px 20px rgba(0,0,0,0.1)' };
const apptCard = { background: '#f8fafc', padding: 15, borderRadius: 8, marginBottom: 10, borderLeft: '4px solid #2563eb' };
const actionBtn = { padding: '8px 16px', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer', marginRight: 10, marginTop: 8 };

export default DoctorDashboard;
