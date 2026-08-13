import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export const Dashboard = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      <nav className="navbar">
        <div className="navbar-content">
          <h1>🔐 Secure Dashboard</h1>
          <div className="navbar-right">
            <div className="user-info">
              Welcome, <strong>{user?.name || 'User'}</strong>
            </div>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="dashboard-content">
          <h2>Welcome to Your Dashboard</h2>
          <p>This page is protected and only accessible to authenticated users.</p>

          <div className="user-details">
            <h3 style={{ marginBottom: '15px', color: '#667eea' }}>Your Profile</h3>
            <p>
              <strong>Name:</strong> {user?.name}
            </p>
            <p>
              <strong>Email:</strong> {user?.email}
            </p>
            <p>
              <strong>User ID:</strong> {user?.id}
            </p>
            <p>
              <strong>Account Status:</strong> <span style={{ color: '#2ecc71' }}>✓ Active</span>
            </p>
          </div>

          <div style={{
            marginTop: '30px',
            padding: '20px',
            backgroundColor: '#f0f7ff',
            borderRadius: '5px',
            borderLeft: '4px solid #667eea'
          }}>
            <h3 style={{ color: '#667eea', marginBottom: '10px' }}>🔒 Authentication Status</h3>
            <p style={{ color: '#555', marginBottom: '10px' }}>
              Your JWT token is securely stored and automatically sent with each API request.
            </p>
            <ul style={{ color: '#555', marginLeft: '20px' }}>
              <li>✓ JWT token validated on every request</li>
              <li>✓ Token will expire after the configured duration</li>
              <li>✓ Click Logout to clear your session</li>
              <li>✓ All data is protected with authentication middleware</li>
            </ul>
          </div>

          <div style={{
            marginTop: '30px',
            padding: '20px',
            backgroundColor: '#f9f9f9',
            borderRadius: '5px'
          }}>
            <h3 style={{ color: '#333', marginBottom: '10px' }}>📋 Features Implemented</h3>
            <ul style={{ color: '#666', marginLeft: '20px', lineHeight: '1.8' }}>
              <li>✓ User Registration with password hashing (bcrypt)</li>
              <li>✓ Secure Login with JWT token generation</li>
              <li>✓ Protected Routes - Dashboard only accessible to authenticated users</li>
              <li>✓ Automatic token attachment to API requests</li>
              <li>✓ JWT validation middleware on backend</li>
              <li>✓ Logout functionality with token cleanup</li>
              <li>✓ Form validation on both frontend and backend</li>
              <li>✓ Secure password storage (no plain text)</li>
              <li>✓ Token expiration handling</li>
              <li>✓ Responsive design for mobile and desktop</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}
