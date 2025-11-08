import { useState } from 'react';
import { useAuth } from '../context/useAuth';

export default function UserProfile({ onClose }) {
    const { user, updateProfile, logout } = useAuth();
    const [formData, setFormData] = useState({
        name: user?.name || '',
        currentPassword: '',
        newPassword: ''
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);

        try {
            await updateProfile(formData);
            setMessage('Profile updated successfully!');
            setFormData({ ...formData, currentPassword: '', newPassword: '' });
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h2>User Profile</h2>
                    <button onClick={onClose} className="btn-close">✕</button>
                </div>

                <div className="user-info">
                    <p><strong>Email:</strong> {user?.email}</p>
                    <p><strong>Member since:</strong> {new Date(user?.createdAt).toLocaleDateString()}</p>
                </div>

                {message && <div className="success-message">{message}</div>}
                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input
                            type="text"
                            id="name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Your name"
                        />
                    </div>

                    <hr className="divider" />
                    <p className="form-section-title">Change Password (optional)</p>

                    <div className="form-group">
                        <label htmlFor="currentPassword">Current Password</label>
                        <input
                            type="password"
                            id="currentPassword"
                            value={formData.currentPassword}
                            onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                            placeholder="Enter current password"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="newPassword">New Password</label>
                        <input
                            type="password"
                            id="newPassword"
                            value={formData.newPassword}
                            onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                            placeholder="Enter new password (min 6 characters)"
                        />
                    </div>

                    <div className="form-actions">
                        <button type="button" onClick={logout} className="btn-danger">
                            Logout
                        </button>
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? 'Updating...' : 'Update Profile'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
