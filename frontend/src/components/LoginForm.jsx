import React, { useState } from 'react';

function LoginForm() {
  const [form, setForm] = useState({
    username: '',
    password: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (res.status === 250) {
        // successful login, redirect to external url
        window.location.href = 'https://kodflix-tau.vercel.app/';
      } else {
        alert('Login failed');
      }
    } catch (err) {
      console.error(err);
      alert('Network error');
    }
  };

  return (
    <div className="login-container">
      <div className="overlay" />
      <img
        className="netflix-logo"
        src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
        alt="Kodflix"
      />
      <div className="form-container">
        <h1>Sign In</h1>
        <form onSubmit={handleSubmit} className="auth-form">
          <input type="text" name="username" placeholder="Username" value={form.username} onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          <button type="submit">Sign In</button>
        </form>
        <p className="small-text">
          New to Kodflix? <a href="/">Sign up now.</a>
        </p>
        <p className="small-text">
          <a href="#">Need help?</a>
        </p>
      </div>
    </div>
  );
}

export default LoginForm;
