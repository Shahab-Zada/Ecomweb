import React, { useState } from 'react';
import login from '../Assets/login.png'; 
import { Link,useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState(null);
const navigate=useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.role);
        localStorage.setItem('name', data.name);
        localStorage.setItem('email', data.email);
  localStorage.setItem('userId', data.userId);
        setStatus({ type: 'success', message: 'Login successful!' });
navigate('/home');
        
      } else {
        setStatus({ type: 'error', message: data.message || 'Login failed.' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Network error. Please try again.' });
    }
  };

  return (
    <div className="container-fluid d-flex align-items-center justify-content-center min-vh-100 ">
      <div className="row w-100 shadow-lg"  style={{ maxWidth: '900px', height: '450px' }}>
        {/* Image section */}
        <div className="col-md-6 p-0">
          <div className="h-100 w-100 d-flex align-items-center justify-content-center bg-light">
            <img src={login} alt="login" className="img-fluid h-100 w-100 object-fit-contain" />
          </div>
        </div>

        {/* Form section */}
        <div className="col-md-6 p-4 bg-white d-flex flex-column justify-content-center">
          <div className="mb-3 d-flex align-items-center">
            <i className="fas fa-cubes  fs-4 text-secondary"></i>
            <h1 className="h4 fw-bold mb-0">Dr. Fazal Herbiotics </h1>
          </div>

          <h2 className="h6 text-muted mb-4">Sign into your account</h2>

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email address</label>
              <input
                type="email"
                id="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                id="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {status && (
              <div className={`mb-3 small ${status.type === 'error' ? 'text-danger' : 'text-success'}`}>
                {status.message}
              </div>
            )}

            <button type="submit" className="btn btn-dark w-100 mb-3">Login</button>

            <div className="d-flex justify-content-between small">
            
              <span>Create account <Link to="/signup" className="text-decoration-none">SignUp here</Link></span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
