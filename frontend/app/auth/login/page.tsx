"use client";

import React, { useState } from 'react';
import axios from 'axios';

export default function AuthPage() {
  // isSignUp state se hum Login aur Signup ke beech switch karenge
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    // Backend URL chunna (isSignUp ke mutabik)
    const endpoint = isSignUp 
      ? 'http://localhost:4000/api/auth/signup' 
      : 'http://localhost:4000/api/auth/login';

    const payload = isSignUp 
      ? { name, email, password } 
      : { email, password };

    try {
      const response = await axios.post(endpoint, payload);

      if (isSignUp) {
        setSuccess('Account created successfully! 🎉 Please Sign In.');
        setIsSignUp(false); // Signup ke baad automatic Login screen par bhej dega
        setName('');
        setPassword('');
      } else {
        if (response.data && response.data.token) {
          localStorage.setItem('token', response.data.token);
          alert('Login Successful! 🎉');
          window.location.href = '/dashboard';
        }
      }
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      minHeight: '100vh', backgroundColor: '#0f172a', fontFamily: 'sans-serif', color: '#ffffff'
    }}>
      <div style={{
        backgroundColor: '#1e293b', padding: '40px', borderRadius: '12px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', width: '100%', maxWidth: '400px'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '24px', fontSize: '24px', fontWeight: 'bold' }}>
          {isSignUp ? 'Create AI Studio Account' : 'AI Studio Pro - Login'}
        </h2>

        {error && (
          <div style={{ backgroundColor: '#ef4444', color: 'white', padding: '10px', borderRadius: '6px', marginBottom: '16px', fontSize: '14px', textAlign: 'center' }}>
            {error}
          </div>
        )}

        {success && (
          <div style={{ backgroundColor: '#10b981', color: 'white', padding: '10px', borderRadius: '6px', marginBottom: '16px', fontSize: '14px', textAlign: 'center' }}>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {isSignUp && (
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', color: '#94a3b8' }}>Full Name</label>
              <input
                type="text" value={name} onChange={(e) => setName(e.target.value)} required
                placeholder="Enter your name"
                style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white', boxSizing: 'border-box' }}
              />
            </div>
          )}

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', color: '#94a3b8' }}>Email Address</label>
            <input
              type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
              placeholder="Enter your email"
              style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', color: '#94a3b8' }}>Password</label>
            <input
              type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
              placeholder="Enter your password"
              style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white', boxSizing: 'border-box' }}
            />
          </div>

          <button
            type="submit" disabled={loading}
            style={{
              width: '100%', padding: '12px', borderRadius: '6px', border: 'none',
              backgroundColor: loading ? '#64748b' : '#3b82f6', color: 'white',
              fontWeight: 'bold', cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Processing...' : isSignUp ? 'Sign Up' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px' }}>
          <p style={{ color: '#94a3b8' }}>
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}
            <button
              onClick={() => { setError(''); setSuccess(''); setIsSignUp(!isSignUp); }}
              style={{
                background: 'none', border: 'none', color: '#3b82f6',
                textDecoration: 'underline', cursor: 'pointer', marginLeft: '5px', fontWeight: 'bold'
              }}
            >
              {isSignUp ? 'Sign In here' : 'Sign Up here'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}