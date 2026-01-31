import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import useSpeech from '../hooks/useSpeech';
import { getQuestions } from '../utils/questions';
import { Mic, MicOff, Send, Clock } from 'lucide-react';
import api from '../api';

const Interview = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { mode, jobRole, difficulty, topic } = location.state || { mode: 'text', jobRole: 'Software Engineer', difficulty: 'Medium', topic: '' };

    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [currentAnswer, setCurrentAnswer] = useState('');
    const [timeLeft, setTimeLeft] = useState(30 * 60);
    const [isFinished, setIsFinished] = useState(false);

    const { isListening, transcript, startListening, stopListening, speak, cancelSpeech, setTranscript } = useSpeech();

    // We use a ref to track if the CURRENT question has been spoken to avoid loops
    const spokenIndexRef = useRef(-1);

    // Initialize Questions
    useEffect(() => {
        const q = getQuestions(jobRole);
        setQuestions(q);
    }, [jobRole]);

    // Timer
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    finishInterview();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Update answer from transcript if in voice mode
    useEffect(() => {
        if (mode === 'voice' && transcript) {
            setCurrentAnswer(transcript);
        }
    }, [transcript, mode]);

    // Speech Logic - Only speak when index changes and hasn't been spoken yet
    useEffect(() => {
        if (questions.length === 0) return;

        if (mode === 'voice') {
            if (spokenIndexRef.current !== currentQuestionIndex) {
                // Cancel any existing speech first
                cancelSpeech();
                // Speak new question
                const questionText = questions[currentQuestionIndex]?.text || questions[currentQuestionIndex];
                speak(questionText);
                spokenIndexRef.current = currentQuestionIndex;
            }
        }
    }, [currentQuestionIndex, mode, questions, speak, cancelSpeech]);

    const handleNext = () => {
        const currentQ = questions[currentQuestionIndex];
        const questionText = currentQ.text || currentQ;

        const newAnswers = [...answers, {
            question: questionText,
            keywords: currentQ.keywords || [],
            answer: currentAnswer
        }];

        setAnswers(newAnswers);
        setCurrentAnswer('');
        setTranscript('');

        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            finishInterview(newAnswers);
        }
    };

    const calculateScore = (finalAnswers) => {
        let totalScore = 0;
        let maxScore = finalAnswers.length * 10; // 10 points per question

        finalAnswers.forEach(ans => {
            let questionScore = 0;
            const userText = (ans.answer || '').toLowerCase();

            // 1. Keyword matching (up to 5 points)
            let matchedKeywords = 0;
            if (ans.keywords && ans.keywords.length > 0) {
                ans.keywords.forEach(kw => {
                    if (userText.includes(kw.toLowerCase())) {
                        matchedKeywords++;
                    }
                });
                // Cap matching at 5 points (e.g. 1 point per keyword up to 5)
                questionScore += Math.min(matchedKeywords, 5);
            } else {
                // If no keywords (legacy), give points for length
                questionScore += 2;
            }

            // 2. Length/Detail check (up to 5 points)
            const wordCount = userText.split(' ').length;
            if (wordCount > 50) questionScore += 5;
            else if (wordCount > 30) questionScore += 4;
            else if (wordCount > 20) questionScore += 3;
            else if (wordCount > 10) questionScore += 2;
            else if (wordCount > 0) questionScore += 1;

            totalScore += questionScore;
        });

        if (maxScore === 0) return 0;
        // Normalize to 100
        return Math.round((totalScore / maxScore) * 100);
    };

    const finishInterview = async (finalAnswers) => {
        setIsFinished(true);
        cancelSpeech();

        const answersToSave = finalAnswers || answers;

        // Calculate REAL score based on keywords
        const score = calculateScore(answersToSave);

        try {
            const userStr = localStorage.getItem('user');
            if (!userStr) return;
            const userId = JSON.parse(userStr)._id;

            const result = {
                userId,
                mode,
                jobRole,
                difficulty,
                topic,
                score, // Real score
                feedback: score > 80 ? "Excellent work! You covered key concepts well." : score > 50 ? "Good start, but try to be more detailed and cover technical terms." : "You need to elaborate more on your answers.",
                questions: answersToSave.map(a => ({
                    question: a.question,
                    userAnswer: a.answer,
                    aiFeedback: "Key topics to mention: " + (a.keywords && a.keywords.length > 0 ? a.keywords.join(', ') : 'N/A')
                }))
            };

            await api.post('/interviews', result);
            navigate('/results', { state: { result } });
        } catch (err) {
            console.error("Failed to save interview", err);
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    return (
        <div className="dashboard-container">
            <div className="glass-panel" style={{ padding: '2rem', minHeight: '80vh', display: 'flex', flexDirection: 'column' }}>
                {/* Header */}
                <div className="nav-bar" style={{ padding: 0, marginBottom: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                    <h3>Mock Interview ({mode === 'voice' ? 'Voice' : 'Text'} Mode)</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: timeLeft < 300 ? '#ef4444' : 'white' }}>
                        <Clock size={20} />
                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{formatTime(timeLeft)}</span>
                    </div>
                </div>

                {/* Question Area */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {questions.length > 0 && (
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', borderLeft: '4px solid var(--primary-color)' }}>
                            <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Question {currentQuestionIndex + 1} of {questions.length}</h4>
                            <p style={{ fontSize: '1.2rem', lineHeight: '1.6' }}>{questions[currentQuestionIndex]?.text || questions[currentQuestionIndex]}</p>
                        </div>
                    )}

                    {/* Answer Area */}
                    <div style={{ flex: 1 }}>
                        {mode === 'voice' ? (
                            <div style={{ textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                                <div
                                    onClick={isListening ? stopListening : startListening}
                                    style={{
                                        width: '80px',
                                        height: '80px',
                                        borderRadius: '50%',
                                        background: isListening ? '#ef4444' : 'var(--primary-color)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        boxShadow: isListening ? '0 0 20px rgba(239, 68, 68, 0.5)' : '0 0 20px rgba(99, 102, 241, 0.5)',
                                        transition: 'all 0.3s'
                                    }}
                                >
                                    {isListening ? <MicOff size={32} /> : <Mic size={32} />}
                                </div>
                                <p style={{ marginTop: '1rem', color: isListening ? '#ef4444' : 'var(--text-secondary)' }}>
                                    {isListening ? 'Listening...' : 'Tap to Speak'}
                                </p>
                                <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', width: '100%', minHeight: '100px', textAlign: 'left' }}>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Transcript:</p>
                                    <p>{currentAnswer || '...'}</p>
                                </div>
                            </div>
                        ) : (
                            <textarea
                                className="input-field"
                                style={{ height: '100%', resize: 'none', fontSize: '1.1rem' }}
                                placeholder="Type your answer here..."
                                value={currentAnswer}
                                onChange={(e) => setCurrentAnswer(e.target.value)}
                            />
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <button onClick={handleNext} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', width: 'auto' }}>
                        {currentQuestionIndex === questions.length - 1 ? 'Finish Interview' : 'Next Question'} <Send size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Interview;
