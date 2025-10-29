import React from 'react';
import './Roomy-landing.css';
import { useNavigate } from 'react-router-dom';

export default function RoomyLanding() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">
          Roomy
        </div>
        <div className="nav-buttons">
          <button className="login-btn" onClick={() => navigate('/login')}>
            Login
          </button>
          <button className="signup-btn" onClick={() => navigate('/register')}>
            Sign Up
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="main-content">
        {/* Hero Section */}
        <div className="hero-section">
          <h1 className="hero-title">
            ROOMY
          </h1>
          <p className="hero-subtitle">
            We Broke 
          </p>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button className="action-btn chores-btn">
            CHORES
          </button>
          <button className="action-btn payments-btn">
            PAYMENTS
          </button>
        </div>

        {/* Feature Cards */}
        <div className="feature-cards">
          <div className="feature-card">
            <div className="feature-icon">
              <span>✓</span>
            </div>
            <h3 className="feature-title">Track Chores</h3>
            <p className="feature-description">
              Do yo chores
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <span>💰</span>
            </div>
            <h3 className="feature-title">Split Payments</h3>
            <p className="feature-description">
              Pay the rent foo
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}