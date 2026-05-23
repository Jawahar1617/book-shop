import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import axios from 'axios';
import './LoginPage.css';

// Hardcoded demo credentials (also works with real MongoDB)
const DEMO_EMAIL = 'jawaharbhuvanesh176@gmail.com';
const DEMO_PASSWORD = 'jawaharbhuvanesh';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [mode, setMode] = useState('login'); // 'login' | 'forgot' | 'otp' | 'reset' | 'success'
  const [loading, setLoading] = useState(false);

  // Login form
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Forgot password
  const [forgotEmail, setForgotEmail] = useState('');

  // OTP
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const otpRefs = useRef([]);

  // Reset password
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Particles
  const [particles] = useState(() =>
    [...Array(50)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1 + Math.random() * 2,
      delay: Math.random() * 3,
      dur: 1.5 + Math.random() * 2,
    }))
  );

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) return toast.error('Please fill in all fields');

    setLoading(true);
    try {
      await login(email, password);
      toast.success('Welcome back! Loading your library...');
      // Small delay for loading feel
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      const msg = err.response?.data?.message || 'Invalid email or password';
      toast.error(msg);
      // Shake effect
      document.querySelector('.login-card')?.classList.add('shake');
      setTimeout(() => document.querySelector('.login-card')?.classList.remove('shake'), 500);
    } finally {
      setLoading(false);
    }
  };

  // Handle forgot password
  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!forgotEmail) return toast.error('Please enter your email');

    setLoading(true);
    try {
      await axios.post('/api/auth/forgot-password', { email: forgotEmail });
      toast.success(`OTP sent to ${forgotEmail}`);
      setMode('otp');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Email not found');
    } finally {
      setLoading(false);
    }
  };

  // OTP input handling
  const handleOtpChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    const paste = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (paste.length === 6) {
      setOtp(paste.split(''));
    }
  };

  // Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const otpStr = otp.join('');
    if (otpStr.length !== 6) return toast.error('Please enter the complete 6-digit OTP');

    setLoading(true);
    try {
      await axios.post('/api/auth/verify-otp', { email: forgotEmail, otp: otpStr });
      toast.success('OTP verified! Set your new password');
      setMode('reset');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid or expired OTP');
      setOtp(['', '', '', '', '', '']);
      otpRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  // Reset password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) return toast.error('Password must be at least 6 characters');
    if (newPassword !== confirmPassword) return toast.error('Passwords do not match');

    setLoading(true);
    try {
      await axios.post('/api/auth/reset-password', {
        email: forgotEmail,
        otp: otp.join(''),
        newPassword
      });
      toast.success('Password reset successfully!');
      setMode('success');
      setTimeout(() => {
        setMode('login');
        setEmail(forgotEmail);
      }, 2500);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Reset failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Starfield */}
      <div className="login-stars">
        {particles.map(p => (
          <div
            key={p.id}
            className="login-star"
            style={{
              left: `${p.x}%`, top: `${p.y}%`,
              width: `${p.size}px`, height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.dur}s`,
            }}
          />
        ))}
      </div>

      {/* Ambient orbs */}
      <div className="login-orb login-orb-1" />
      <div className="login-orb login-orb-2" />
      <div className="login-orb login-orb-3" />

      {/* Left panel */}
      <div className="login-left">
        <div className="login-left-content">
          <div className="login-logo">
            <div className="login-logo-book">
              <span>📚</span>
              <div className="login-logo-glow" />
            </div>
            <div className="login-logo-text">
              <h1>Book Publishing</h1>
              <span>CMS</span>
            </div>
          </div>

          <div className="login-tagline">
            <h2>Where Stories<br /><span>Come to Life</span></h2>
            <p>Publish your masterpieces. Reach thousands of readers. Build your legacy.</p>
          </div>

          {/* Floating books */}
          <div className="floating-books">
            {['🏰', '🚀', '🔍', '💕', '⚔️', '👻'].map((emoji, i) => (
              <div
                key={i}
                className="floating-book"
                style={{
                  animationDelay: `${i * 0.6}s`,
                  left: `${10 + (i % 3) * 30}%`,
                  top: `${20 + Math.floor(i / 3) * 40}%`,
                }}
              >
                {emoji}
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="login-stats">
            {[
              { val: '10K+', label: 'Authors' },
              { val: '50K+', label: 'Books' },
              { val: '1M+', label: 'Readers' },
            ].map(s => (
              <div key={s.label} className="login-stat">
                <span className="stat-val">{s.val}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - Form */}
      <div className="login-right">
        <div className="login-card">
          {/* ===== LOGIN ===== */}
          {mode === 'login' && (
            <div className="login-form-wrap animate-fade-in">
              <div className="form-header">
                <h2>Welcome Back</h2>
                <p>Sign in to your author account</p>
              </div>

              {/* Demo hint */}
              <div className="demo-hint">
                <span>🔑</span>
                <span>Demo: <strong>{DEMO_EMAIL}</strong> / <strong>{DEMO_PASSWORD}</strong></span>
              </div>

              <form onSubmit={handleLogin} className="auth-form">
                <div className="field-group">
                  <label>Email Address</label>
                  <div className="input-wrap">
                    <span className="input-icon">✉️</span>
                    <input
                      type="email"
                      className="input-field"
                      placeholder="john@example.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label>Password</label>
                  <div className="input-wrap">
                    <span className="input-icon">🔒</span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="input-field"
                      placeholder="Enter your password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      className="eye-btn"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? '🙈' : '👁'}
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  className="forgot-link"
                  onClick={() => { setForgotEmail(email); setMode('forgot'); }}
                >
                  Forgot Password?
                </button>

                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? (
                    <span className="btn-loading">
                      <span className="btn-spinner" />
                      Signing in...
                    </span>
                  ) : (
                    <span>Sign In ✦</span>
                  )}
                </button>
              </form>

              <div className="form-footer">
                <p>Don't have an account?</p>
                <button
                  className="switch-btn"
                  onClick={() => {
                    // For demo, redirect to a register note
                    toast('Registration available via API. Use demo credentials!', { icon: '📖' });
                  }}
                >
                  Create Account
                </button>
              </div>
            </div>
          )}

          {/* ===== FORGOT PASSWORD ===== */}
          {mode === 'forgot' && (
            <div className="login-form-wrap animate-fade-in">
              <button className="back-btn" onClick={() => setMode('login')}>← Back</button>
              <div className="form-header">
                <div className="form-icon-big">🔑</div>
                <h2>Forgot Password?</h2>
                <p>Enter your email and we'll send a verification code</p>
              </div>

              <form onSubmit={handleForgotPassword} className="auth-form">
                <div className="field-group">
                  <label>Email Address</label>
                  <div className="input-wrap">
                    <span className="input-icon">✉️</span>
                    <input
                      type="email"
                      className="input-field"
                      placeholder="Enter your registered email"
                      value={forgotEmail}
                      onChange={e => setForgotEmail(e.target.value)}
                    />
                  </div>
                </div>

                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? (
                    <span className="btn-loading"><span className="btn-spinner" />Sending OTP...</span>
                  ) : (
                    'Send Verification Code 📧'
                  )}
                </button>
              </form>
            </div>
          )}

          {/* ===== OTP VERIFICATION ===== */}
          {mode === 'otp' && (
            <div className="login-form-wrap animate-fade-in">
              <button className="back-btn" onClick={() => setMode('forgot')}>← Back</button>
              <div className="form-header">
                <div className="form-icon-big">📱</div>
                <h2>Enter Verification Code</h2>
                <p>We sent a 6-digit code to <strong>{forgotEmail}</strong></p>
              </div>

              <form onSubmit={handleVerifyOtp} className="auth-form">
                <div className="otp-inputs" onPaste={handleOtpPaste}>
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      ref={el => otpRefs.current[i] = el}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      className={`otp-box ${digit ? 'filled' : ''}`}
                      value={digit}
                      onChange={e => handleOtpChange(e.target.value, i)}
                      onKeyDown={e => handleOtpKeyDown(e, i)}
                    />
                  ))}
                </div>

                <p className="otp-note">⏰ Code expires in 10 minutes</p>

                <button type="submit" className="submit-btn" disabled={loading || otp.join('').length < 6}>
                  {loading ? (
                    <span className="btn-loading"><span className="btn-spinner" />Verifying...</span>
                  ) : (
                    'Verify Code ✓'
                  )}
                </button>

                <button
                  type="button"
                  className="resend-btn"
                  onClick={handleForgotPassword}
                >
                  Resend Code
                </button>
              </form>
            </div>
          )}

          {/* ===== RESET PASSWORD ===== */}
          {mode === 'reset' && (
            <div className="login-form-wrap animate-fade-in">
              <div className="form-header">
                <div className="form-icon-big">🔐</div>
                <h2>Set New Password</h2>
                <p>Create a strong password for your account</p>
              </div>

              <form onSubmit={handleResetPassword} className="auth-form">
                <div className="field-group">
                  <label>New Password</label>
                  <div className="input-wrap">
                    <span className="input-icon">🔒</span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="input-field"
                      placeholder="Min. 6 characters"
                      value={newPassword}
                      onChange={e => setNewPassword(e.target.value)}
                    />
                    <button type="button" className="eye-btn" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? '🙈' : '👁'}
                    </button>
                  </div>
                </div>

                <div className="field-group">
                  <label>Confirm Password</label>
                  <div className="input-wrap">
                    <span className="input-icon">🔒</span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="input-field"
                      placeholder="Re-enter password"
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                    />
                  </div>
                  {confirmPassword && newPassword !== confirmPassword && (
                    <span className="field-error">Passwords don't match</span>
                  )}
                </div>

                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? (
                    <span className="btn-loading"><span className="btn-spinner" />Resetting...</span>
                  ) : (
                    'Reset Password 🔐'
                  )}
                </button>
              </form>
            </div>
          )}

          {/* ===== SUCCESS ===== */}
          {mode === 'success' && (
            <div className="login-form-wrap animate-fade-in success-screen">
              <div className="success-icon">✅</div>
              <h2>Password Reset!</h2>
              <p>Your password has been changed successfully. Redirecting to login...</p>
              <div className="success-loader" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;