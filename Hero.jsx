import React from 'react';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-bg-shapes">
                <div className="shape shape-1"></div>
                <div className="shape shape-2"></div>
                <div className="shape shape-3"></div>
            </div>

            <div className="hero-content">
                <h1>Master New Skills with <br /><span className="gradient-text">Online Workshops</span></h1>
                <p>
                    Join thousands of learners in live, interactive training sessions led by industry experts.
                    Grow your career with hands-on workshops tailored for you.
                </p>

                <div className="hero-cta">
                    <button className="btn btn-primary btn-lg">
                        Start Learning Free <i className="fas fa-arrow-right" style={{ marginLeft: '0.5rem' }}></i>
                    </button>
                    <button className="btn btn-ghost btn-lg">
                        <i className="fas fa-play-circle" style={{ marginRight: '0.5rem' }}></i> Browse Workshops
                    </button>
                </div>

                <div className="hero-stats">
                    <div className="stat">
                        <span className="stat-num">500+</span>
                        <span className="stat-label">Workshops</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat">
                        <span className="stat-num">12K+</span>
                        <span className="stat-label">Learners</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat">
                        <span className="stat-num">98%</span>
                        <span className="stat-label">Satisfaction</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
