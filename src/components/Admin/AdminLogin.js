import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../Driver/Driver.css'; // ✅ FIXED PATH

function AdminLogin() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    alert('Admin login successful!');
  };

  return (
    <div className="container mt-5">
      <div className="driver-form">
        <h2 className="text-center mb-4">Admin Login</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label>Email</label>
            <input type="email" className="form-control" required />
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input type="password" className="form-control" required />
          </div>
          <button type="submit" className="btn btn-primary w-100">Login</button>
        </form>
        <p className="mt-3 text-center">
          First time here?{' '}
          <span
            onClick={() => navigate('/admin/signup')}
            style={{ color: 'blue', cursor: 'pointer' }}
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;
