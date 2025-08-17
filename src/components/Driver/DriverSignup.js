import React from 'react';
import './Driver.css'; // same CSS used here

function DriverSignup() {
  const handleSignup = (e) => {
    e.preventDefault();
    alert('Driver signed up successfully!');
  };

  return (
    <div className="container mt-5">
      <div className="driver-form">
        <h2 className="text-center mb-4">Driver Sign Up</h2>
        <form onSubmit={handleSignup}>
          <div className="mb-3">
            <label>Name</label>
            <input type="text" className="form-control" required />
          </div>
          <div className="mb-3">
            <label>Email</label>
            <input type="email" className="form-control" required />
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input type="password" className="form-control" required />
          </div>
          <button type="submit" className="btn btn-success w-100">Sign Up</button>
        </form>
      </div>
    </div>
  );
}

export default DriverSignup;
