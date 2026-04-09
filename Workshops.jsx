import React, { useEffect, useState } from 'react';
import { DB } from '../services/db';

const Workshops = () => {
    const [workshops, setWorkshops] = useState([]);

    useEffect(() => {
        setWorkshops(DB.getWorkshops());
    }, []);

    return (
        <section className="workshops-section" id="workshops">
            <div className="section-header">
                <span className="section-tag">Popular Workshops</span>
                <h2>Start with Our Top Sessions</h2>
            </div>
            <div className="workshops-grid">
                {workshops.map((w, i) => (
                    <div key={w.id || i} className="w-card">
                        <div className="w-card-banner" style={{ background: w.color || 'var(--gradient-2)' }}>
                            {w.emoji || '🎓'}
                        </div>
                        <div className="w-card-body">
                            <div className="w-card-tags">
                                <span className="tag tag-blue">{w.category}</span>
                            </div>
                            <h3>{w.title}</h3>
                            <div className="w-meta">
                                <span><i className="fas fa-user-tie"></i> {w.instructor}</span>
                            </div>
                            <div className="w-card-footer">
                                <span style={{ fontSize: '.8rem', color: 'var(--text-muted)' }}>Registered: {DB.getRegistrationsByWorkshop(w.id).length}/{w.maxSlots}</span>
                                <button className="btn btn-primary btn-sm">View Details</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Workshops;
