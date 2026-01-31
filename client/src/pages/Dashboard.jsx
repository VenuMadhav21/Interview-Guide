import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import ResumeUpload from '../components/ResumeUpload';
import { Mic, MessageSquare } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Settings from '../components/Settings';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('home');

    // Home Tab State
    const [resumeUploaded, setResumeUploaded] = useState(false);
    const [jobRole, setJobRole] = useState('Software Engineer');
    const [difficulty, setDifficulty] = useState('Medium');
    const [topic, setTopic] = useState('');

    // History Tab State
    const [history, setHistory] = useState([]);

    // Fetch History whenever tab is 'history'
    useEffect(() => {
        if (activeTab === 'history' && user) {
            const fetchHistory = async () => {
                try {
                    const res = await api.get(`/interviews/${user._id}`);
                    setHistory(res.data.reverse());
                } catch (err) {
                    console.error("Failed to fetch history", err);
                }
            };
            fetchHistory();
        }
    }, [activeTab, user]);

    const handleUploadSuccess = (data) => {
        setResumeUploaded(true);
        console.log('Resume uploaded:', data);
    };

    const startInterview = (mode) => {
        navigate('/interview', {
            state: {
                mode,
                jobRole,
                difficulty,
                topic
            }
        });
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'settings':
                return <Settings user={user} />;
            case 'history':
                return (
                    <div className="glass-panel" style={{ padding: '2rem', height: '100%' }}>
                        <h2 style={{ marginBottom: '1.5rem' }}>Interview History</h2>
                        {history.length === 0 ? <p>No past interviews found.</p> : (
                            <div style={{ display: 'grid', gap: '1rem', overflowY: 'auto', maxHeight: '70vh', paddingRight: '0.5rem' }}>
                                {history.map(item => (
                                    <div key={item._id} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{item.jobRole || 'General'} <span style={{ fontSize: '0.9rem', opacity: 0.7, background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '4px', marginLeft: '0.5rem' }}>({item.difficulty || 'Medium'})</span></p>
                                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>{new Date(item.createdAt).toLocaleDateString()} at {new Date(item.createdAt).toLocaleTimeString()} • {item.mode === 'voice' ? '🎤 Voice' : '⌨️ Text'}</p>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                            <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: item.score >= 80 ? '#22c55e' : item.score >= 60 ? '#eab308' : '#ef4444' }}>
                                                {item.score}/100
                                            </span>
                                            <button
                                                onClick={() => navigate('/results', { state: { result: item } })}
                                                style={{ background: 'var(--primary-color)', color: 'white', padding: '0.6rem 1.2rem', borderRadius: '8px', cursor: 'pointer', transition: 'filter 0.3s' }}
                                                onMouseEnter={(e) => e.target.style.filter = 'brightness(1.1)'}
                                                onMouseLeave={(e) => e.target.style.filter = 'brightness(1)'}
                                            >
                                                View Results
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            case 'home':
            default:
                return !resumeUploaded ? (
                    <ResumeUpload onUploadSuccess={handleUploadSuccess} />
                ) : (
                    <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', height: '100%' }}>
                        <h2 style={{ marginBottom: '2rem' }}>Configure Your Interview</h2>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '3rem', textAlign: 'left', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Job Role</label>
                                <div style={{ position: 'relative' }}>
                                    <select
                                        className="input-field"
                                        value={jobRole}
                                        onChange={(e) => setJobRole(e.target.value)}
                                        style={{ appearance: 'none', cursor: 'pointer' }}
                                    >
                                        <option value="Software Engineer">Software Engineer</option>
                                        <option value="Product Manager">Product Manager</option>
                                        <option value="Data Scientist">Data Scientist</option>
                                        <option value="Marketing Specialist">Marketing Specialist</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Difficulty</label>
                                <select
                                    className="input-field"
                                    value={difficulty}
                                    onChange={(e) => setDifficulty(e.target.value)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <option value="Easy">Easy</option>
                                    <option value="Medium">Medium</option>
                                    <option value="Hard">Hard</option>
                                </select>
                            </div>
                            <div style={{ gridColumn: '1 / -1' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Specific Topic (Optional)</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="e.g., React, System Design, Behavioral"
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                />
                            </div>
                        </div>

                        <h3 style={{ marginBottom: '1.5rem' }}>Select Mode to Start</h3>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                            <div
                                onClick={() => startInterview('voice')}
                                style={{
                                    background: 'rgba(255,255,255,0.05)',
                                    padding: '2rem',
                                    borderRadius: '16px',
                                    cursor: 'pointer',
                                    border: '1px solid transparent',
                                    transition: 'all 0.3s',
                                    width: '250px'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = 'var(--primary-color)';
                                    e.currentTarget.style.transform = 'translateY(-5px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = 'transparent';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <Mic size={48} color="#ec4899" style={{ marginBottom: '1rem' }} />
                                <h3>Voice Mode</h3>
                                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Speak directly with the AI.</p>
                            </div>

                            <div
                                onClick={() => startInterview('text')}
                                style={{
                                    background: 'rgba(255,255,255,0.05)',
                                    padding: '2rem',
                                    borderRadius: '16px',
                                    cursor: 'pointer',
                                    border: '1px solid transparent',
                                    transition: 'all 0.3s',
                                    width: '250px'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = 'var(--accent-color)';
                                    e.currentTarget.style.transform = 'translateY(-5px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = 'transparent';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <MessageSquare size={48} color="#8b5cf6" style={{ marginBottom: '1rem' }} />
                                <h3>Text Mode</h3>
                                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Type your answers.</p>
                            </div>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: '280px 1fr',
            minHeight: '100vh',
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '2rem',
            gap: '2rem'
        }}>
            {/* Sidebar */}
            <Sidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                logout={logout}
                user={user}
            />

            {/* Content Area */}
            <main style={{ marginTop: '2rem' }}>
                {renderContent()}
            </main>
        </div>
    );
};

export default Dashboard;
