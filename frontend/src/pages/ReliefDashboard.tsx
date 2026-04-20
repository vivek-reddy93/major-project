import React, { useState } from 'react';
// import { Authenticator } from '@aws-amplify/ui-react';

interface ReliefDashboardProps {
    user: any;
    signOut: ((data?: any) => void) | undefined;
}

const ReliefDashboard: React.FC<ReliefDashboardProps> = ({ user, signOut }) => {
    // Mock resources data
    const [resources] = useState([
        { id: '1', type: 'Food', qty: 500, unit: 'Packets', location: 'Mumbai' },
        { id: '2', type: 'Water', qty: 1000, unit: 'Liters', location: 'Chennai' },
        { id: '3', type: 'Medical Kits', qty: 200, unit: 'Box', location: 'Delhi' },
    ]);

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h2>Relief Organization Dashboard</h2>
                <div className="user-info">
                    <span>Org: {user.username}</span>
                    <button onClick={signOut} className="btn-signout">Sign Out</button>
                </div>
            </header>

            <div className="resources-section">
                <h3>Manage Resources</h3>
                <table className="resources-table">
                    <thead>
                        <tr>
                            <th>Type</th>
                            <th>Quantity</th>
                            <th>Unit</th>
                            <th>Location</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {resources.map((res) => (
                            <tr key={res.id}>
                                <td>{res.type}</td>
                                <td>{res.qty}</td>
                                <td>{res.unit}</td>
                                <td>{res.location}</td>
                                <td>
                                    <button className="btn-sm">Update</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <button className="btn-primary mt-4">Add New Resource</button>
            </div>
        </div>
    );
};

export default ReliefDashboard;
