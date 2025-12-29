import React from 'react';

const Sidebar = ({ onNavigate, activePage }) => {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'courses', label: 'My Courses', icon: '📚' },
        { id: 'assignments', label: 'Assignments', icon: '📝' },
        { id: 'calendar', label: 'Calendar', icon: '📅' },
        { id: 'settings', label: 'Settings', icon: '⚙️' },
    ];

    return (
        <aside className="glass-panel" style={{
            width: 'var(--sidebar-width)',
            margin: '1rem',
            height: 'calc(100vh - 2rem)',
            display: 'flex',
            flexDirection: 'column',
            padding: '1.5rem'
        }}>
            <div style={{ marginBottom: '3rem' }}>
                <h1 style={{
                    fontSize: '1.8rem',
                    fontWeight: '800',
                    background: 'linear-gradient(to right, var(--color-primary), var(--color-accent))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '0.5rem'
                }}>
                    Study<br />Nexus
                </h1>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Personalize your focus.</p>
            </div>

            <nav style={{ flex: 1 }}>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {navItems.map((item) => (
                        <li key={item.id}>
                            <a href="#"
                                onClick={(e) => { e.preventDefault(); onNavigate(item.id); }}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    padding: '0.75rem 1rem',
                                    borderRadius: 'var(--radius-md)',
                                    background: activePage === item.id ? 'rgba(139, 92, 246, 0.2)' : 'transparent',
                                    color: activePage === item.id ? '#fff' : 'var(--color-text-secondary)',
                                    fontWeight: activePage === item.id ? '600' : '400',
                                    transition: 'all 0.2s ease'
                                }}>
                                <span>{item.icon}</span>
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            <div style={{
                marginTop: 'auto',
                paddingTop: '1rem',
                borderTop: '1px solid var(--glass-border)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
            }}>
                <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))'
                }} />
                <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: '600' }}>Student</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 'normal' }}>Pro Plan</p>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
