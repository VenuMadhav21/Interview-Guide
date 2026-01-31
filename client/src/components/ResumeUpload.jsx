import { useState } from 'react';
import { Upload, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import api from '../api';

const ResumeUpload = ({ onUploadSuccess }) => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setError('');
        setSuccess(false);
    };

    const handleUpload = async () => {
        if (!file) {
            setError('Please select a file first.');
            return;
        }

        const formData = new FormData();
        formData.append('resume', file);
        // Ideally we'd send username too if needed by backend filename logic, but token handles auth
        // Backend uses req.body.username which might be missing if relying on token only.
        // Let's rely on backend using user info if I updated it, but currently upload route expects req.body.username optionally.
        // I will append it if I can access user context, but for now date timestamp is fine.

        setUploading(true);
        try {
            const res = await api.post('/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setSuccess(true);
            if (onUploadSuccess) onUploadSuccess(res.data);
        } catch (err) {
            setError('Upload failed. Please try again.');
            console.error(err);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', marginTop: '2rem' }}>
            <Upload size={48} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ marginBottom: '1rem' }}>Upload Your Resume</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                Supports PDF, DOCX, TXT. We'll analyze it to generate questions.
            </p>

            <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                <input
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx,.txt"
                    style={{ color: 'white' }}
                />
            </div>

            {error && (
                <div style={{ color: '#ef4444', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <AlertCircle size={16} /> {error}
                </div>
            )}

            {success && (
                <div style={{ color: '#22c55e', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <CheckCircle size={16} /> Upload Successful!
                </div>
            )}

            <button
                onClick={handleUpload}
                className="btn-primary"
                disabled={uploading || success}
                style={{ opacity: uploading || success ? 0.7 : 1, maxWidth: '200px' }}
            >
                {uploading ? <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><Loader className="animate-spin" size={16} /> Uploading...</div> : success ? 'Uploaded' : 'Upload Resume'}
            </button>
        </div>
    );
};

export default ResumeUpload;
