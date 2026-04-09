import React from 'react';

const Features = () => {
    const features = [
        { icon: 'fa-calendar-alt', title: 'Smart Scheduling', desc: 'Browse and register for workshops that fit your schedule.', color: 'icon-blue' },
        { icon: 'fa-video', title: 'Live & Recorded', desc: 'Attend live workshops or catch up with recorded sessions.', color: 'icon-purple' },
        { icon: 'fa-certificate', title: 'Certifications', desc: 'Earn verified certificates upon completion of workshops.', color: 'icon-green' },
    ];

    return (
        <section className="features-section" id="features">
            <div className="section-header">
                <span className="section-tag">Why SkillForge</span>
                <h2>Everything You Need to Learn & Grow</h2>
            </div>
            <div className="features-grid">
                {features.map((f, i) => (
                    <div key={i} className="feature-card">
                        <div className={`feature-icon ${f.color}`}><i className={`fas ${f.icon}`}></i></div>
                        <h3>{f.title}</h3>
                        <p>{f.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Features;
