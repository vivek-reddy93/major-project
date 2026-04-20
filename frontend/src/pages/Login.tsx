import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useMockAuth } from '../context/MockAuthContext';
import './Login.css';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login, register } = useMockAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Default redirect to home, or back to where they came from
    // const from = location.state?.from?.pathname || '/'; 
    // Usually, admin goes to admin dashboard
    const from = location.state?.from?.pathname || '/admin';

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        let success;
        if (isLogin) {
            success = await login(username, password);
        } else {
            success = await register(username, password);
        }

        if (success) {
            // Admin goes to admin panel, User goes to home or where they were
            if (username === 'vivek') {
                navigate('/admin', { replace: true });
            } else {
                navigate(from === '/login' ? '/' : from, { replace: true });
            }
        } else {
            setError(isLogin ? 'Invalid credentials' : 'User already exists');
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2>{isLogin ? 'System Login' : 'User Registration'}</h2>
                <div className="auth-tabs">
                    <button
                        type="button"
                        className={isLogin ? 'active' : ''}
                        onClick={() => setIsLogin(true)}
                    >Login</button>
                    <button
                        type="button"
                        className={!isLogin ? 'active' : ''}
                        onClick={() => setIsLogin(false)}
                    >Register</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter username"
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                        />
                    </div>
                    {error && <p className="error-message">{error}</p>}

                    <button type="submit" className="btn-primary">
                        {isLogin ? 'Login' : 'Register'}
                    </button>

                    {isLogin && <p className="hint">Admin: vivek / vivekreddy</p>}
                </form>
            </div>
        </div>
    );
};

export default Login;
