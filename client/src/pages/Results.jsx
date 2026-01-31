import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, AlertTriangle } from 'lucide-react';

const Results = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const result = location.state?.result;

    if (!result) {
        return (
            <div className="dashboard-container">
                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
                    <h2>No Results Found</h2>
                    <button onClick={() => navigate('/dashboard')} className="btn-primary" style={{ marginTop: '1rem' }}>Go Dashboard</button>
                </div>
            </div>
        );
    }

    const getScoreColor = (score) => {
        if (score >= 80) return '#22c55e';
        if (score >= 60) return '#eab308';
        return '#ef4444';
    };

    return (
        <div className="dashboard-container">
            <div className="glass-panel" style={{ padding: '3rem' }}>
                <div className="nav-bar" style={{ padding: 0, marginBottom: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                    <h2>Interview Results</h2>
                    <button onClick={() => navigate('/dashboard')} className="btn-primary" style={{ width: 'auto' }}>Back to Dashboard</button>
                </div>

                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <div style={{
                        width: '150px',
                        height: '150px',
                        borderRadius: '50%',
                        border: `8px solid ${getScoreColor(result.score)}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto',
                        fontSize: '3rem',
                        fontWeight: 'bold'
                    }}>
                        {result.score}
                        <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 'normal' }}>/100</span>
                    </div>
                    <h3 style={{ marginTop: '1.5rem' }}>
                        {result.score >= 80 ? 'Excellent!' : result.score >= 60 ? 'Good Job!' : 'Needs Improvement'}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>{result.feedback}</p>
                </div>

                <h3 style={{ marginBottom: '1.5rem' }}>Detailed Breakdown</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {result.questions.map((q, idx) => (
                        <div key={idx} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px' }}>
                            <p style={{ fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Q{idx + 1}: {q.question}</p>
                            <p style={{ marginBottom: '1rem', paddingLeft: '1rem', borderLeft: '2px solid var(--primary-color)' }}>{q.userAnswer || <i>No answer provided</i>}</p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#eab308', fontSize: '0.9rem' }}>
                                <AlertTriangle size={16} /> AI Insight: {q.aiFeedback}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Results;
