import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
                <ul className="nav-links">
                    <li><a href="#features">Features</a></li>
                    <li><a href="#workshops">Workshops</a></li>
                    {user ? (
                        <>
                            <li><Link to={user.role === 'admin' ? '/admin' : '/dashboard'}>Dashboard</Link></li>
                            <li><button onClick={handleLogout} className="btn btn-outline btn-sm">Logout</button></li>
                        </>
                    ) : (
                        <>
                            <li><Link to="/login" className="btn btn-outline btn-sm">Login</Link></li>
                            <li><Link to="/signup" className="btn btn-primary btn-sm">Get Started</Link></li>
                        </>
                    )}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
