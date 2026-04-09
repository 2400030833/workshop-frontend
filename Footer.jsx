import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="footer-brand">
                    <div><i className="fab fa-react" style={{ color: '#61dafb' }}></i> <span>React</span></div>
                    <p>Empowering learners worldwide through online workshops and training.</p>
                </div>
                <div style={{ display: 'flex', gap: '4rem' }}>
                    <div>
                        <h4 style={{ fontSize: '.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '1rem' }}>Platform</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '.5rem', fontSize: '.9rem', color: 'var(--text-secondary)' }}>
                            <li>Login</li>
                            <li>Sign Up</li>
                            <li>Workshops</li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{ fontSize: '.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '1rem' }}>Company</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '.5rem', fontSize: '.9rem', color: 'var(--text-secondary)' }}>
                            <li>About</li>
                            <li>Features</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>© 2026 React. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
