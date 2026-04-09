import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DB } from '../services/db';

const UserDashboard = () => {
    const { user, logout } = useAuth();
    const [activePage, setActivePage] = useState('overview');
    const [workshops, setWorkshops] = useState([]);
    const [registrations, setRegistrations] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            setWorkshops(DB.getWorkshops());
            setRegistrations(DB.getRegistrationsByUser(user.id));
        }
    }, [user]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const registerWorkshop = (workshopId) => {
        if (DB.isRegistered(user.id, workshopId)) return;
        DB.addRegistration({ userId: user.id, workshopId, userName: user.name, userEmail: user.email });
        setRegistrations(DB.getRegistrationsByUser(user.id));
    };

    const cancelRegistration = (workshopId) => {
        if (!window.confirm('Cancel registration?')) return;
        DB.cancelRegistration(user.id, workshopId);
        setRegistrations(DB.getRegistrationsByUser(user.id));
    };

    const renderOverview = () => {
        const myWorkshops = registrations.map(r => DB.getWorkshopById(r.workshopId)).filter(Boolean);
        return (
            <div className="page-view active">
                <div className="top-bar">
                    <div>
                        <h1 className="page-title">Welcome back, {user.name.split(' ')[0]}! 👋</h1>
                        <p className="page-subtitle">Here's what's happening with your learning journey.</p>
                    </div>
                </div>

                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon icon-blue"><i className="fas fa-bookmark"></i></div>
                        <div><div className="stat-card-value">{registrations.length}</div><div className="stat-card-label">Registered</div></div>
                    </div>
                    {/* Add more stats if needed */}
                </div>

                <div className="card">
                    <div className="card-header">
                        <h3>My Workshops</h3>
                        <button className="btn btn-outline btn-sm" onClick={() => setActivePage('my-workshops')}>View All</button>
                    </div>
                    {myWorkshops.length === 0 ? (
                        <div className="empty-state"><p>No registrations yet.</p></div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
                            {myWorkshops.map(w => (
                                <div key={w.id} className="material-item">
                                    <div style={{ fontWeight: 600 }}>{w.title}</div>
                                    <div style={{ fontSize: '.8rem', color: 'var(--text-muted)' }}>{w.date} at {w.time}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        );
    };

    const renderBrowse = () => {
        return (
            <div className="page-view active">
                <div className="top-bar">
                    <h1 className="page-title">Browse Workshops</h1>
                </div>
                <div className="section-grid">
                    {workshops.map(w => {
                        const isReg = registrations.some(r => r.workshopId === w.id);
                        return (
                            <div key={w.id} className="w-card">
                                <div className="w-card-banner" style={{ background: w.color }}>{w.emoji}</div>
                                <div className="w-card-body">
                                    <h3>{w.title}</h3>
                                    <div className="w-meta">
                                        <span><i className="fas fa-calendar"></i> {w.date}</span>
                                        <span><i className="fas fa-user-tie"></i> {w.instructor}</span>
                                    </div>
                                    <div className="w-card-footer">
                                        {isReg ? (
                                            <button className="btn btn-success btn-sm" disabled>Registered</button>
                                        ) : (
                                            <button className="btn btn-primary btn-sm" onClick={() => registerWorkshop(w.id)}>Register</button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    return (
        <div className="dashboard-body">
            <aside className="sidebar">
                <div className="sidebar-user">
                    <div className="user-avatar">{user.name.charAt(0)}</div>
                    <div className="user-info">
                        <div className="user-name">{user.name}</div>
                        <div className="user-role">Learner</div>
                    </div>
                </div>
                <nav className="sidebar-nav">
                    <div className="sidebar-item" onClick={() => setActivePage('overview')}>Overview</div>
                    <div className="sidebar-item" onClick={() => setActivePage('browse')}>Browse</div>
                    <div className="sidebar-item" onClick={() => setActivePage('my-workshops')}>My Registrations</div>
                </nav>
                <div className="sidebar-footer">
                    <button className="logout-btn" onClick={handleLogout}><i className="fas fa-sign-out-alt"></i> Logout</button>
                </div>
            </aside>

            <main className="main-content">
                {activePage === 'overview' && renderOverview()}
                {activePage === 'browse' && renderBrowse()}
                {activePage === 'my-workshops' && (
                    <div className="page-view active">
                        <h1 className="page-title">My Registrations</h1>
                        <div className="section-grid">
                            {registrations.map(r => {
                                const w = DB.getWorkshopById(r.workshopId);
                                if (!w) return null;
                                return (
                                    <div key={w.id} className="w-card">
                                        <div className="w-card-banner" style={{ background: w.color }}>{w.emoji}</div>
                                        <div className="w-card-body">
                                            <h3>{w.title}</h3>
                                            <div className="w-card-footer">
                                                <button className="btn btn-danger btn-sm" onClick={() => cancelRegistration(w.id)}>Cancel</button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default UserDashboard;
