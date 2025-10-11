import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Button, Container, FormWrapper, Header, HeaderText, Input, Logo, Title } from '../styles/loginStyles';
import { login, type LoginRequest } from '../api/login';
import wissenLogo from '../assets/wissenlogo.png';

const DARK_BG = '#101624';
const DARK_CARD = '#181e2e';
const DARK_TEXT = '#f3f3f3';
const DARK_SUB = '#b0b8c9';
const DARK_INPUT = '#232a3b';
const DARK_BORDER = '#2c3550';
const DARK_BTN = '#2563eb';
const DARK_BTN_HOVER = '#1e40af';

const Login = () => {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.background = dark ? DARK_BG : '#fff';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const requestData: LoginRequest = {
        username: user,
        password: pass,
    };
    try {
      const response = await login(requestData);
      if (response === true) {
        localStorage.setItem("auth", "true");
        navigate('/upload');
      } else {
        toast.error('Invalid credentials ❌');
      }
    } catch (error) {
      toast.error('Login failed. Server error ⚠️');
      console.error(error);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: dark ? DARK_BG : '#fff', display: 'flex', flexDirection: 'column' }}>
      {/* Logo top left */}
      <div style={{ padding: '32px 0 0 32px', position: 'absolute', zIndex: 2 }}>
        <div style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 4px 24px rgba(0,0,0,0.07)', padding: '8px 24px', display: 'inline-block' }}>
          <img src={wissenLogo} alt="Wissen Logo" style={{ height: '38px', display: 'block', borderRadius: '8px', background: '#fff' }} />
        </div>
      </div>
      {/* Dark mode toggle top right */}
      <button
        aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        onClick={() => setDark(d => !d)}
        style={{
          position: 'absolute',
          top: 36,
          right: 36,
          zIndex: 3,
          background: dark ? DARK_CARD : '#fff',
          border: 'none',
          borderRadius: '50%',
          width: 44,
          height: 44,
          boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'background 0.2s',
        }}
      >
        {dark ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f3f3f3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2m11-11h-2M3 12H1m16.95 6.95-1.41-1.41M6.34 6.34 4.93 4.93m12.02 0-1.41 1.41M6.34 17.66l-1.41 1.41"/></svg>
        )}
      </button>
      {/* Centered login card */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <form onSubmit={handleLogin} style={{ background: dark ? DARK_CARD : '#fff', borderRadius: '18px', boxShadow: '0 2px 16px rgba(0,0,0,0.07)', padding: '48px 40px 32px 40px', minWidth: 400, maxWidth: 420, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ color: dark ? DARK_SUB : '#64748b', fontWeight: 500, fontSize: '1.05rem', textAlign: 'center', marginBottom: 8 }}>Welcome to</div>
          <div style={{ fontWeight: 700, fontSize: '2.1rem', textAlign: 'center', marginBottom: 8, color: dark ? DARK_TEXT : '#111' }}>Excel Upload Pro</div>
          <div style={{ color: dark ? DARK_SUB : '#64748b', fontSize: '1.05rem', textAlign: 'center', marginBottom: 32, maxWidth: 320 }}>
            Sign in to your account to access powerful Excel processing tools and analytics
          </div>
          <div style={{ width: '100%', marginBottom: 12 }}>
            <label style={{ fontWeight: 600, color: dark ? DARK_TEXT : '#222', fontSize: '1rem', marginBottom: 6, display: 'block' }}>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={user}
              onChange={e => setUser(e.target.value)}
              style={{ width: '100%', padding: '13px 14px', borderRadius: 8, border: `1.5px solid ${dark ? DARK_BORDER : '#e5e7eb'}`, fontSize: 16, marginBottom: 0, background: dark ? DARK_INPUT : '#f8fafc', color: dark ? DARK_TEXT : '#111', outline: 'none', marginTop: 4 }}
              autoComplete="username"
              required
            />
          </div>
          <div style={{ width: '100%', marginBottom: 18 }}>
            <label style={{ fontWeight: 600, color: dark ? DARK_TEXT : '#222', fontSize: '1rem', marginBottom: 6, display: 'block' }}>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={pass}
              onChange={e => setPass(e.target.value)}
              style={{ width: '100%', padding: '13px 14px', borderRadius: 8, border: `1.5px solid ${dark ? DARK_BORDER : '#e5e7eb'}`, fontSize: 16, marginBottom: 0, background: dark ? DARK_INPUT : '#f8fafc', color: dark ? DARK_TEXT : '#111', outline: 'none', marginTop: 4 }}
              autoComplete="current-password"
              required
            />
          </div>
          <button type="submit" style={{ width: '100%', background: dark ? DARK_BTN : '#0a2e6c', color: '#fff', fontWeight: 600, fontSize: '1.15rem', border: 'none', borderRadius: 8, padding: '14px 0', marginTop: 8, marginBottom: 12, boxShadow: dark ? '0 2px 8px rgba(37,99,235,0.10)' : '0 2px 8px rgba(10,46,108,0.07)', cursor: 'pointer', transition: 'background 0.2s' }}
            onMouseOver={e => { if (dark) e.currentTarget.style.background = DARK_BTN_HOVER; }}
            onMouseOut={e => { if (dark) e.currentTarget.style.background = DARK_BTN; }}
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
