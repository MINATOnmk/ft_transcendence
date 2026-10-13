import React from 'react';

export default function Header() {
  return (
    <header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', padding: '14px 48px', background: '#ffffff', borderBottom: '1px solid #e8eef9' }}>
      <a href="/landing" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0b1437', fontWeight: 800, fontSize: '22px', letterSpacing: '-0.02em' }}>
        <span style={{ width: '34px', height: '34px', borderRadius: '10px', background: '#1a6cff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="#fff" />
          </svg>
        </span>
        <span>Clinic<span style={{ color: '#1a6cff' }}>Flow</span></span>
      </a>
      <nav aria-label="Main" style={{ display: 'flex', flexWrap: 'wrap', gap: '28px' }}>
        <a className="navlink" href="/landing">Home</a>
        <a className="navlink" href="/search" style={{ color: '#1a6cff', fontWeight: 700 }}>Find a Doctor</a>
        <a className="navlink" href="/queue">My Appointments</a>
        <a className="navlink" href="#features">Features</a>
        <a className="navlink" href="#about">About</a>
        <a className="navlink" href="#contact">Contact</a>
      </nav>
      <button className="btn-primary" type="button" style={{ flex: '0 0 auto', minWidth: '150px', minHeight: '56px', border: 0, borderRadius: '14px', color: '#ffffff', fontSize: '15px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '0 28px', height: '32px', width: '145px', backgroundColor: 'rgba(255, 0, 0, 0.78)' }}>
        <span>Logout</span>
      </button>
    </header>
  );
}