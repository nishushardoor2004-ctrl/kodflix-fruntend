import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SignupForm() {
  const [form, setForm] = useState({
    username: '',
    password: '',
    email: '',
    phone: ''
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (res.status === 201) {
        // go to login page
        navigate('/login');
      } else {
        alert('Signup failed');
      }
    } catch (err) {
      console.error(err);
      alert('Network error');
    }
  };

  return (
    <div className="signup-container">
      <div className="overlay" />
      <img
        className="netflix-logo"
        src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
        alt="Kodflix"
      />
      <div className="form-container">
        <h1>Sign Up</h1>
        <form onSubmit={handleSubmit} className="auth-form">
          <input type="text" name="username" placeholder="Username" value={form.username} onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input type="tel" name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
          <button type="submit">Sign Up</button>
        </form>
        <p className="small-text">
          By signing up you agree to the <a href="#">Terms of Use</a> and <a href="#">Privacy Policy</a>.
        </p>
        <p className="small-text">
          Already have an account? <a href="/login">Sign in</a>.
        </p>
      </div>
    </div>
  );
}

export default SignupForm;
