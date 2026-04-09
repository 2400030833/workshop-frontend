import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DB } from '../services/db';

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const [activePage, setActivePage] = useState('overview');
    const [workshops, setWorkshops] = useState([]);
    const [registrations, setRegistrations] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [newWorkshop, setNewWorkshop] = useState({
        title: '',
        category: 'Development',
        date: '',
        time: '',
        instructor: '',
        duration: '',
        maxSlots: 30,
        level: 'Beginner',
        emoji: '💡',
        description: ''
    });

    const navigate = useNavigate();

    useEffect(() => {
        setWorkshops(DB.getWorkshops());
        setRegistrations(DB.getRegistrations());
    }, []);

    const deleteWorkshop = (id) => {
        if (!window.confirm('Delete this workshop?')) return;
        DB.deleteWorkshop(id);
        setWorkshops(DB.getWorkshops());
        setRegistrations(DB.getRegistrations());
    };

    const handleCreateWorkshop = (e) => {
        e.preventDefault();
        const colors = [
            'linear-gradient(135deg,#6366f1,#8b5cf6)',
            'linear-gradient(135deg,#14b8a6,#6366f1)',
            'linear-gradient(135deg,#f59e0b,#ef4444)',
            'linear-gradient(135deg,#ec4899,#8b5cf6)'
        ];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];

        DB.addWorkshop({ ...newWorkshop, color: randomColor, status: 'upcoming' });
        setWorkshops(DB.getWorkshops());
        setShowModal(false);
        setNewWorkshop({
            title: '',
            category: 'Development',
            date: '',
            time: '',
            instructor: '',
            duration: '',
            maxSlots: 30,
            level: 'Beginner',
            emoji: '💡',
            description: ''
        });
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="dashboard-body">
            <aside className="sidebar">
                <div className="sidebar-user">
                    <div className="user-avatar" style={{ background: 'var(--accent-purple)' }}>{user.name.charAt(0)}</div>
                    <div className="user-info">
                        <div className="user-name">{user.name}</div>
                        <div className="user-role">Administrator</div>
                    </div>
                </div>
                <nav className="sidebar-nav">
                    <div className={`sidebar-item ${activePage === 'overview' ? 'active' : ''}`} onClick={() => setActivePage('overview')}>
                        <i className="fas fa-th-large"></i> Overview
                    </div>
                    <div className={`sidebar-item ${activePage === 'workshops' ? 'active' : ''}`} onClick={() => setActivePage('workshops')}>
                        <i className="fas fa-chalkboard"></i> Manage Workshops
                    </div>
                    <div className={`sidebar-item ${activePage === 'registrations' ? 'active' : ''}`} onClick={() => setActivePage('registrations')}>
                        <i className="fas fa-users"></i> All Registrations
                    </div>
                </nav>
                <div className="sidebar-footer">
                    <button className="logout-btn" onClick={handleLogout}><i className="fas fa-sign-out-alt"></i> Logout</button>
                </div>
            </aside>

            <main className="main-content">
                {activePage === 'overview' && (
                    <div className="page-view active">
                        <h1 className="page-title">Admin Overview</h1>
                        <div className="stats-grid">
                            <div className="stat-card">
                                <div className="stat-icon icon-blue"><i className="fas fa-chalkboard"></i></div>
                                <div><div className="stat-card-value">{workshops.length}</div><div className="stat-card-label">Total Workshops</div></div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon icon-green"><i className="fas fa-users"></i></div>
                                <div><div className="stat-card-value">{registrations.length}</div><div className="stat-card-label">Total Regs</div></div>
                            </div>
                        </div>
                    </div>
                )}

                {activePage === 'workshops' && (
                    <div className="page-view active">
                        <div className="top-bar">
                            <h1 className="page-title">Manage Workshops</h1>
                            <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>
                                <i className="fas fa-plus"></i> Add New
                            </button>
                        </div>
                        <div className="card">
                            <div className="table-wrap">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Title</th>
                                            <th>Date / Time</th>
                                            <th>Instructor</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {workshops.map(w => (
                                            <tr key={w.id}>
                                                <td>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
                                                        <span style={{ fontSize: '1.2rem' }}>{w.emoji}</span>
                                                        <strong>{w.title}</strong>
                                                    </div>
                                                </td>
                                                <td>{w.date} <br /><span style={{ fontSize: '.8rem', color: 'var(--text-muted)' }}>{w.time}</span></td>
                                                <td>{w.instructor}</td>
                                                <td>
                                                    <button className="btn btn-danger btn-sm" onClick={() => deleteWorkshop(w.id)}>
                                                        <i className="fas fa-trash"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {activePage === 'registrations' && (
                    <div className="page-view active">
                        <h1 className="page-title">All Registrations</h1>
                        <div className="card">
                            <div className="table-wrap">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>User</th>
                                            <th>Workshop</th>
                                            <th>Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {registrations.map(r => {
                                            const w = DB.getWorkshopById(r.workshopId);
                                            return (
                                                <tr key={r.id}>
                                                    <td>
                                                        <div style={{ fontWeight: 600 }}>{r.userName}</div>
                                                        <div style={{ fontSize: '.8rem', color: 'var(--text-muted)' }}>{r.userEmail}</div>
                                                    </td>
                                                    <td>{w ? w.title : 'Deleted Workshop'}</td>
                                                    <td>{r.registeredAt.split('T')[0]}</td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* Add Workshop Modal */}
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2>Add New Workshop</h2>
                            <button className="close-btn" onClick={() => setShowModal(false)}>&times;</button>
                        </div>
                        <form onSubmit={handleCreateWorkshop} className="auth-form">
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className="form-group">
                                    <label>Workshop Title</label>
                                    <input
                                        type="text" className="form-input" placeholder="e.g. Master React" required
                                        value={newWorkshop.title} onChange={e => setNewWorkshop({ ...newWorkshop, title: e.target.value })}
                                        style={{ paddingLeft: '1rem' }}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Instructor Name</label>
                                    <input
                                        type="text" className="form-input" placeholder="e.g. John Smith" required
                                        value={newWorkshop.instructor} onChange={e => setNewWorkshop({ ...newWorkshop, instructor: e.target.value })}
                                        style={{ paddingLeft: '1rem' }}
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                                <div className="form-group">
                                    <label>Category</label>
                                    <select
                                        className="form-input" style={{ paddingLeft: '1rem' }}
                                        value={newWorkshop.category} onChange={e => setNewWorkshop({ ...newWorkshop, category: e.target.value })}
                                    >
                                        <option>Development</option>
                                        <option>Design</option>
                                        <option>Marketing</option>
                                        <option>Business</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Date</label>
                                    <input
                                        type="date" className="form-input" required
                                        value={newWorkshop.date} onChange={e => setNewWorkshop({ ...newWorkshop, date: e.target.value })}
                                        style={{ paddingLeft: '1rem' }}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Time</label>
                                    <input
                                        type="time" className="form-input" required
                                        value={newWorkshop.time} onChange={e => setNewWorkshop({ ...newWorkshop, time: e.target.value })}
                                        style={{ paddingLeft: '1rem' }}
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                                <div className="form-group">
                                    <label>Duration</label>
                                    <input
                                        type="text" className="form-input" placeholder="e.g. 2 hours" required
                                        value={newWorkshop.duration} onChange={e => setNewWorkshop({ ...newWorkshop, duration: e.target.value })}
                                        style={{ paddingLeft: '1rem' }}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Max Slots</label>
                                    <input
                                        type="number" className="form-input" placeholder="30" required
                                        value={newWorkshop.maxSlots} onChange={e => setNewWorkshop({ ...newWorkshop, maxSlots: parseInt(e.target.value) })}
                                        style={{ paddingLeft: '1rem' }}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Emoji Icon</label>
                                    <input
                                        type="text" className="form-input" placeholder="e.g. 🚀" required
                                        value={newWorkshop.emoji} onChange={e => setNewWorkshop({ ...newWorkshop, emoji: e.target.value })}
                                        style={{ paddingLeft: '1rem' }}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    className="form-input" rows="3" placeholder="Brief overview of the workshop..." required
                                    value={newWorkshop.description} onChange={e => setNewWorkshop({ ...newWorkshop, description: e.target.value })}
                                    style={{ paddingLeft: '1rem', height: 'auto', fontFamily: 'inherit' }}
                                ></textarea>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Create Workshop</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
