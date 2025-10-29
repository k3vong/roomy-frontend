import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="logo">Roomy</div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </nav>
      
      <div className="dashboard-content">
        <h1>Welcome, {user.firstName}! 👋</h1>
        <div className="user-info">
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
        
        <div className="dashboard-cards">
          <div className="dashboard-card">
            <h2>🏠 My Apartment</h2>
            <p>View and manage your apartment details</p>
          </div>
          
          <div className="dashboard-card">
            <h2>✓ Chores</h2>
            <p>Track and assign household chores</p>
          </div>
          
          <div className="dashboard-card">
            <h2>💰 Payments</h2>
            <p>Manage rent and bill splitting</p>
          </div>
          
          <div className="dashboard-card">
            <h2>👥 Roommates</h2>
            <p>View and invite roommates</p>
          </div>
        </div>
      </div>
    </div>
  );
}