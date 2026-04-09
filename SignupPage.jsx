import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SignupPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters.');
            setLoading(false);
            return;
        }

        setTimeout(() => {
            const newUser = signup(formData);
            if (newUser) {
                if (newUser.role === 'admin') navigate('/admin');
                else navigate('/dashboard');
            } else {
                setError('Email already exists.');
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
                        <div style={{ fontSize: '2.5rem', marginBottom: '.5rem' }}>🚀</div>
                        <h2>Start Your <span className="gradient-text">Learning Journey</span></h2>
                        <p>Join thousands of learners growing their skills through live workshops.</p>
                    </div>
                </div>

                <div className="auth-right">
                    <div style={{ marginBottom: '1.5rem' }}>
                        <Link to="/" style={{ color: 'var(--text-muted)', fontSize: '.85rem', display: 'flex', alignItems: 'center', gap: '.35rem' }}>
                            <i className="fas fa-arrow-left"></i> Back to Home
                        </Link>
                    </div>
                    <h2>Create Account</h2>
                    <p className="subtitle">Fill in your details to get started</p>

                    {error && (
                        <div className="alert alert-error show">
                            <i className="fas fa-exclamation-circle"></i> <span>{error}</span>
                        </div>
                    )}

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Full Name</label>
                            <div className="form-input-wrap">
                                <i className="fas fa-user"></i>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="John Doe"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <div className="form-input-wrap">
                                <i className="fas fa-envelope"></i>
                                <input
                                    type="email"
                                    className="form-input"
                                    placeholder="you@example.com"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                                    placeholder="Min. 6 characters"
                                    required
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Register as</label>
                            <div className="role-select">
                                <button
                                    type="button"
                                    className={`role-btn ${formData.role === 'user' ? 'active' : ''}`}
                                    onClick={() => setFormData({ ...formData, role: 'user' })}
                                >
                                    <i className="fas fa-graduation-cap"></i> Learner
                                </button>
                                <button
                                    type="button"
                                    className={`role-btn ${formData.role === 'admin' ? 'active' : ''}`}
                                    onClick={() => setFormData({ ...formData, role: 'admin' })}
                                >
                                    <i className="fas fa-user-shield"></i> Admin
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '.85rem' }} disabled={loading}>
                            {loading ? <><i className="fas fa-spinner fa-spin"></i> Creating...</> : <>Create Account <i className="fas fa-arrow-right"></i></>}
                        </button>
                    </form>
                    <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;
