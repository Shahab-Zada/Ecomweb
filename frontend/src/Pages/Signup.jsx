import React, { useState } from 'react';
import login from '../Assets/login.png';
import {Link} from 'react-router-dom';
const Signup = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setStatus({ type: 'error', message: 'Passwords do not match.' });
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/api/auth/register", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', message: 'Registration successful!' });
        setForm({ name: '', email: '', password: '', confirmPassword: '' });
      } else {
        setStatus({ type: 'error', message: data.message || 'Registration failed.' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Network error. Please try again.' });
    }
  };

  return (
    <div className="container-fluid d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="row w-100 shadow-lg" style={{ maxWidth: '900px', height: '520px' }}>
        {/* Image Section */}
        <div className="col-md-6 p-0">
          <div className="h-100 w-100 d-flex align-items-center justify-content-center bg-white">
            <img
              src={login}
              alt="register"
              className="img-fluid"
              style={{  height: '100%', width: '100%' }}
            />
          </div>
        </div>

        {/* Form Section */}
        <div className="col-md-6 p-4 bg-white d-flex flex-column justify-content-center">
          <div className="mb-3 d-flex align-items-center">
            <i className="fas fa-cubes  fs-4 text-secondary"></i>
            <h1 className="h4 fw-bold mb-0">Dr. Fazal Herbiotics</h1>
          </div>

          <h2 className="h6 text-muted mb-4">Create your account</h2>

          <form onSubmit={handleRegister}>
            <div className="mb-1">
              <label htmlFor="name" className="form-label">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-1">
              <label htmlFor="email" className="form-label">Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-1">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                className="form-control"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className="form-control"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            {status && (
              <div className={`mb-3 small ${status.type === 'error' ? 'text-danger' : 'text-success'}`}>
                {status.message}
              </div>
            )}

            <button type="submit" className="btn btn-dark w-100 mb-4">Register</button>

            <div className="text-sm text-muted">
              Already have an account? <Link to="/login" className="text-decoration-none">Login here</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
