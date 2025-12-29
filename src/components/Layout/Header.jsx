import React from 'react';

const Header = ({ title = "Dashboard" }) => {
    return (
        <header className="glass-panel" style={{
            height: 'var(--header-height)',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 2rem'
        }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{title}</h2>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <button style={{
                    padding: '0.5rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(255,255,255,0.05)',
                    color: 'var(--color-text-secondary)',
                    border: '1px solid var(--glass-border)'
                }}>
                    🔍 Search...
                </button>
            </div>
        </header>
    );
};

export default Header;
