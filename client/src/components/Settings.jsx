import React, { useState } from 'react';
import { User, Mic, Monitor, Volume2 } from 'lucide-react';
import useSpeech from '../hooks/useSpeech';

const Settings = ({ user }) => {
    const { startListening, stopListening, isListening, transcript } = useSpeech();

    return (
        <div className="glass-panel" style={{ padding: '2rem', height: '100%' }}>
            <h2 style={{ marginBottom: '2rem' }}>Settings</h2>

            {/* Profile Section */}
            <section style={{ marginBottom: '3rem' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
                    <User size={20} /> Profile Information
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Username</label>
                        <input className="input-field" value={user?.username || ''} disabled style={{ opacity: 0.7, cursor: 'not-allowed' }} />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Email</label>
                        <input className="input-field" value={user?.email || ''} disabled style={{ opacity: 0.7, cursor: 'not-allowed' }} />
                    </div>
                </div>
            </section>

            {/* App Preferences */}
            <section style={{ marginBottom: '3rem' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
                    <Monitor size={20} /> App Preferences
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                    <div>
                        <p style={{ fontWeight: 'bold' }}>Dark Mode</p>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Always on (System Default)</p>
                    </div>
                    <div style={{ width: '40px', height: '20px', background: 'var(--primary-color)', borderRadius: '20px', position: 'relative' }}>
                        <div style={{ width: '16px', height: '16px', background: 'white', borderRadius: '50%', position: 'absolute', top: '2px', right: '2px' }}></div>
                    </div>
                </div>
            </section>

            {/* Audio Test */}
            <section>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
                    <Mic size={20} /> Audio & Microphone
                </h3>
                <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <p>Test your microphone before the interview.</p>
                        <button
                            onClick={isListening ? stopListening : startListening}
                            style={{
                                background: isListening ? '#ef4444' : 'var(--primary-color)',
                                color: 'white',
                                padding: '0.5rem 1rem',
                                borderRadius: '6px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            {isListening ? <><Monitor size={16} /> Stop Test</> : <><Mic size={16} /> Start Test</>}
                        </button>
                    </div>
                    {isListening && (
                        <div style={{ marginTop: '1rem' }}>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Microphone Input Detected:</p>
                            <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', minHeight: '60px' }}>
                                {transcript || <span style={{ fontStyle: 'italic', opacity: 0.5 }}>Speak something...</span>}
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Settings;
