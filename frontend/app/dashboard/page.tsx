"use client";

import React, { useState } from 'react';

export default function DashboardPage() {
  // Active tab track karne ke liye state
  const [activeTab, setActiveTab] = useState('overview');
  
  // AI Tools states
  const [prompt, setPrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState('');
  const [loading, setLoading] = useState(false);

  // Function: Text to Image call karne ke liye
  const handleGenerateImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt) return;
    setLoading(true);
    setGeneratedImage('');

    try {
      // Yeh aapke backend server (Port 4000) ke real route ko hit karega
      const response = await fetch('http://localhost:4000/api/ai/text-to-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      const data = await response.json();
      if (data.imageUrl) {
        setGeneratedImage(data.imageUrl);
      } else {
        alert('Image generate nahi ho payi, backend check karein.');
      }
    } catch (err) {
      console.error(err);
      alert('Backend se connection fail ho gaya!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#0f172a', color: 'white', fontFamily: 'sans-serif' }}>
      
      {/* 1. SIDEBAR NAVIGATION */}
      <div style={{ width: '260px', backgroundColor: '#1e293b', padding: '20px', display: 'flex', flexDirection: 'col', gap: '10px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#3b82f6', marginBottom: '20px', textAlign: 'center' }}>AI Studio Pro</h2>
        
        <button onClick={() => setActiveTab('overview')} style={buttonStyle(activeTab === 'overview')}>📊 Dashboard Overview</button>
        <button onClick={() => setActiveTab('text-to-image')} style={buttonStyle(activeTab === 'text-to-image')}>🎨 Text To Image AI</button>
        <button onClick={() => setActiveTab('ai-chat')} style={buttonStyle(activeTab === 'ai-chat')}>💬 AI Smart Chat</button>
        <button onClick={() => setActiveTab('settings')} style={buttonStyle(activeTab === 'settings')}>⚙️ Studio Settings</button>
        
        <div style={{ marginTop: 'auto', paddingTop: '20px' }}>
          <button onClick={() => window.location.href = '/auth/login'} style={{ width: '100%', padding: '10px', backgroundColor: '#ef4444', border: 'none', color: 'white', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>🚪 Logout</button>
        </div>
      </div>

      {/* 2. MAIN CONTENT AREA */}
      <div style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>Welcome Back, Creator! 👋</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' }}>
              <div style={cardStyle}><h3>Credits Remaining</h3><p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>320</p></div>
              <div style={cardStyle}><h3>AI Generations</h3><p style={{ fontSize: '24px', fontWeight: 'bold' }}>14</p></div>
              <div style={cardStyle}><h3>Transactions</h3><p style={{ fontSize: '24px', fontWeight: 'bold' }}>9</p></div>
              <div style={cardStyle}><h3>Current Plan</h3><p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6' }}>Pro Plan</p></div>
            </div>
            <div style={{ padding: '30px', backgroundColor: '#1e293b', borderRadius: '8px' }}>
              <h3>Getting Started</h3>
              <p style={{ color: '#94a3b8', marginTop: '10px' }}>Left sidebar mein diye gaye tools par click karein aur apne backend ke AI functions ko live test karein.</p>
            </div>
          </div>
        )}

        {/* TEXT TO IMAGE AI TAB */}
        {activeTab === 'text-to-image' && (
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '10px' }}>🎨 AI Text to Image Generator</h1>
            <p style={{ color: '#94a3b8', marginBottom: '30px' }}>Apna prompt likhein aur backend AI model se image generate karein.</p>
            
            <div style={{ backgroundColor: '#1e293b', padding: '30px', borderRadius: '12px', maxWidth: '600px' }}>
              <form onSubmit={handleGenerateImage}>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#94a3b8' }}>AI Prompt Describe Karein</label>
                  <textarea 
                    value={prompt} onChange={(e) => setPrompt(e.target.value)} required
                    placeholder="Example: A futuristic robot cooking in a traditional Indian kitchen, 3D render..."
                    style={{ width: '100%', height: '100px', padding: '12px', borderRadius: '6px', backgroundColor: '#0f172a', color: 'white', border: '1px solid #334155', boxSizing: 'border-box', resize: 'none' }}
                  />
                </div>
                <button type="submit" disabled={loading} style={{ width: '100%', padding: '12px', backgroundColor: loading ? '#64748b' : '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: loading ? 'not-allowed' : 'pointer' }}>
                  {loading ? 'AI Brain Working... 🧠' : 'Generate Stunning Image ✨'}
                </button>
              </form>

              {generatedImage && (
                <div style={{ marginTop: '30px', textAlign: 'center' }}>
                  <h3 style={{ marginBottom: '10px' }}>AI Generated Result:</h3>
                  <img src={generatedImage} alt="AI Result" style={{ maxWidth: '100%', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.5)' }} />
                </div>
              )}
            </div>
          </div>
        )}

        {/* AI SMART CHAT TAB */}
        {activeTab === 'ai-chat' && (
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '10px' }}>💬 AI Smart Chat Assistant</h1>
            <p style={{ color: '#94a3b8', marginBottom: '20px' }}>Backend LLM Model se direct baatchit karein.</p>
            <div style={{ backgroundColor: '#1e293b', padding: '20px', borderRadius: '8px', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
              Chat interface backend API connectivity ke liye ready hai!
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>⚙️ Studio Settings</h1>
            <div style={cardStyle}>
              <h3>Profile Settings</h3>
              <p style={{ color: '#94a3b8', marginTop: '5px' }}>Manage your API connections and dashboard preferences here.</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

// Styling Functions helper
const buttonStyle = (isActive: boolean) => ({
  width: '100%', padding: '12px 15px', textAlign: 'left' as const,
  backgroundColor: isActive ? '#3b82f6' : 'transparent',
  color: isActive ? 'white' : '#94a3b8', border: 'none', borderRadius: '6px',
  cursor: 'pointer', fontSize: '15px', fontWeight: 'bold' as const,
  transition: 'all 0.2s', display: 'block', marginBottom: '5px'
});

const cardStyle = {
  backgroundColor: '#1e293b', padding: '20px', borderRadius: '8px',
  border: '1px solid #334155'
};