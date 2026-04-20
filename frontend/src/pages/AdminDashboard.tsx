import React, { useState } from 'react';
import { useAlerts, type Alert } from '../context/AlertContext';
import './Dashboard.css';

interface AdminDashboardProps {
    user: any;
    signOut: ((data?: any) => void) | undefined;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, signOut }) => {
    const { alerts, addAlert, updateAlert } = useAlerts();

    // Form State
    const [formData, setFormData] = useState({
        type: 'Flood',
        location: '',
        severity: 'High',
        description: ''
    });
    const [editingId, setEditingId] = useState<string | null>(null);
    const [message, setMessage] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');

        if (editingId) {
            // Update existing alert
            updateAlert(editingId, {
                type: formData.type,
                location: formData.location,
                severity: formData.severity,
                description: formData.description,
            });
            setMessage('Alert updated successfully!');
            setEditingId(null);
        } else {
            // Create new alert
            addAlert({
                type: formData.type,
                location: formData.location,
                severity: formData.severity,
                description: formData.description,
                createdBy: user.username
            });
            setMessage('Alert broadcasted successfully!');
        }

        // Reset form
        setFormData({
            type: 'Flood',
            location: '',
            severity: 'High',
            description: ''
        });
    };

    const handleEdit = (alertItem: Alert) => {
        setFormData({
            type: alertItem.type,
            location: alertItem.location,
            severity: alertItem.severity,
            description: alertItem.description
        });
        setEditingId(alertItem.id);
        setMessage('Editing alert...');
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleNotify = (alertItem: Alert) => {
        // Simulation
        const devices = Math.floor(Math.random() * 5000) + 1000;
        alert(`BROADCAST SENT: Notification sent to ${devices} active devices near ${alertItem.location}.`);
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h2>Admin Dashboard</h2>
                <div className="user-info">
                    <span>Welcome, {user.username}</span>
                    <button onClick={signOut} className="btn-signout">Sign Out</button>
                </div>
            </header>

            <div className="alert-form-card">
                <h3>{editingId ? 'Edit Disaster Alert' : 'Create Disaster Alert'}</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Disaster Type</label>
                        <select name="type" value={formData.type} onChange={handleChange}>
                            <option value="Flood">Flood</option>
                            <option value="Earthquake">Earthquake</option>
                            <option value="Cyclone">Cyclone</option>
                            <option value="Fire">Fire</option>
                            <option value="Tsunami">Tsunami</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Location</label>
                        <input
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="City, Region or Coordinates"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Severity</label>
                        <select name="severity" value={formData.severity} onChange={handleChange}>
                            <option value="Critical">Critical</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={4}
                            placeholder="Detailed description and instructions"
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn-primary">
                            {editingId ? 'Update Alert' : 'Broadcast Alert'}
                        </button>
                        {editingId && (
                            <button
                                type="button"
                                className="btn-secondary"
                                onClick={() => {
                                    setEditingId(null);
                                    setFormData({ type: 'Flood', location: '', severity: 'High', description: '' });
                                    setMessage('');
                                }}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
                {message && <p className={`message ${message.includes('Error') ? 'error' : 'success'}`}>{message}</p>}
            </div>

            <div className="existing-alerts">
                <h3>Manage Active Alerts</h3>
                {alerts.length === 0 ? (
                    <p>No active alerts.</p>
                ) : (
                    <ul className="admin-alert-list">
                        {alerts.map(alert => (
                            <li key={alert.id} className="admin-alert-item">
                                <div className="alert-info">
                                    <strong>{alert.type} - {alert.location}</strong>
                                    <span className={`badge ${alert.severity.toLowerCase()}`}>{alert.severity}</span>
                                    <p>{alert.description}</p>
                                    <small>ID: {alert.id} | {new Date(alert.timestamp).toLocaleString()}</small>
                                </div>
                                <div className="alert-actions">
                                    <button onClick={() => handleEdit(alert)} className="btn-edit">Edit</button>
                                    <button onClick={() => handleNotify(alert)} className="btn-notify">Notify Users</button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
