import React from 'react';
import { Home, History, Settings, LogOut, User } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, logout, user }) => {
    const menuItems = [
        { id: 'home', label: 'Dashboard', icon: <Home size={20} /> },
        { id: 'history', label: 'History', icon: <History size={20} /> },
        { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
    ];

    return (
        <div className="glass-panel" style={{
            height: 'calc(100vh - 4rem)',
            display: 'flex',
            flexDirection: 'column',
            padding: '1.5rem',
            position: 'sticky',
            top: '2rem'
        }}>
            {/* Logo */}
            <div style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: '32px', height: '32px', background: 'var(--primary-color)', borderRadius: '8px' }}></div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>Mock<span style={{ color: 'var(--primary-color)' }}>AI</span></h2>
            </div>

            {/* Menu */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                {menuItems.map((item) => (
                    <div
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '1rem',
                            borderRadius: '12px',
                            cursor: 'pointer',
                            background: activeTab === item.id ? 'var(--primary-color)' : 'transparent',
                            color: activeTab === item.id ? 'white' : 'var(--text-secondary)',
                            transition: 'all 0.3s'
                        }}
                        onMouseEnter={(e) => {
                            if (activeTab !== item.id) e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                        }}
                        onMouseLeave={(e) => {
                            if (activeTab !== item.id) e.currentTarget.style.background = 'transparent';
                        }}
                    >
                        {item.icon}
                        <span style={{ fontWeight: 500 }}>{item.label}</span>
                    </div>
                ))}
            </div>

            {/* User Profile */}
            <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid var(--glass-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={20} />
                    </div>
                    <div>
                        <p style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{user?.username || 'User'}</p>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{user?.email || 'user@example.com'}</p>
                    </div>
                </div>
                <button
                    onClick={logout}
                    style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        padding: '0.8rem',
                        borderRadius: '8px',
                        background: 'rgba(239, 68, 68, 0.1)',
                        color: '#ef4444',
                        transition: 'background 0.3s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'}
                >
                    <LogOut size={18} /> Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
