import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        setTimeout(() => {
            if (login(email, password)) {
                const u = JSON.parse(localStorage.getItem('skillforge_db')).currentUser;
                if (u.role === 'admin') navigate('/admin');
                else navigate('/dashboard');
            } else {
                setError('Invalid email or password.');
                setLoading(false);
            }
        }, 800);
    };

    return (
        <div className="auth-body">
            <div className="auth-bg">
                <div className="shape shape-1"></div>
                <div className="shape shape-2"></div>
            </div>

            <div className="auth-container">
                <div className="auth-left">
                    <div className="auth-left-content">
                        <div style={{ fontSize: '2.5rem', marginBottom: '.5rem' }}>🎓</div>
                        <h2>Welcome Back to <span className="gradient-text">React</span></h2>
                        <p>Your learning journey continues here. Access your workshops, materials, and community.</p>
                    </div>
                </div>

                <div className="auth-right">
                    <div style={{ marginBottom: '2rem' }}>
                        <Link to="/" style={{ color: 'var(--text-muted)', fontSize: '.85rem', display: 'flex', alignItems: 'center', gap: '.35rem' }}>
                            <i className="fas fa-arrow-left"></i> Back to Home
                        </Link>
                    </div>
                    <h2>Sign In</h2>
                    <p className="subtitle">Enter your credentials to access your account</p>

                    {error && (
                        <div className="alert alert-error show">
                            <i className="fas fa-exclamation-circle"></i> <span>{error}</span>
                        </div>
                    )}

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Email Address</label>
                            <div className="form-input-wrap">
                                <i className="fas fa-envelope"></i>
                                <input
                                    type="email"
                                    className="form-input"
                                    placeholder="you@example.com"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <div className="form-input-wrap">
                                <i className="fas fa-lock"></i>
                                <input
                                    type="password"
                                    className="form-input"
                                    placeholder="••••••••"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '.85rem' }} disabled={loading}>
                            {loading ? <><i className="fas fa-spinner fa-spin"></i> Signing in...</> : <>Sign In <i className="fas fa-arrow-right"></i></>}
                        </button>
                    </form>

                    <div className="auth-divider"><span>Demo Credentials</span></div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
                        <button className="btn btn-outline btn-sm" style={{ justifyContent: 'center' }} onClick={() => { setEmail('admin@skillforge.com'); setPassword('admin123'); }}>
                            <i className="fas fa-user-shield"></i> Admin
                        </button>
                        <button className="btn btn-outline btn-sm" style={{ justifyContent: 'center' }} onClick={() => { setEmail('jane@example.com'); setPassword('user123'); }}>
                            <i className="fas fa-user"></i> User
                        </button>
                    </div>

                    <p className="auth-switch">Don't have an account? <Link to="/signup">Sign up free</Link></p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
