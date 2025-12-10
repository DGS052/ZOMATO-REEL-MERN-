import React from 'react';
import '../../styles/auth.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'

const UserLogin = () => {
    const navigate = useNavigate();
    const [error, setError] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        const email = e.target.email.value;
        const password = e.target.password.value;

        try {
            const response = await axios.post("http://localhost:5000/api/auth/user/login", {
                email,
                password
            }, {
                withCredentials: true
            })
            navigate("/");
        } catch (error) {
            console.error("Login failed", error);
            setError(error.response?.data?.message || "Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h2 className="auth-title">Welcome Back</h2>
                    <p className="auth-subtitle">Login to your account to continue</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {error && <div style={{ color: 'red', marginBottom: '10px', textAlign: 'center' }}>{error}</div>}
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input className="form-input" type="email" placeholder="john@example.com" name="email" required />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input className="form-input" type="password" placeholder="••••••••" name="password" required />
                    </div>

                    <button className="submit-btn" type="submit" disabled={loading}>
                        {loading ? 'Logging in...' : 'Log In'}
                    </button>

                    <div className="auth-footer">
                        New to Zomato? <Link to="/user/register" className="auth-link">Create account</Link>
                    </div>

                    <div className="auth-switch">
                        Partner login? <Link to="/food-partner/login" className="auth-link">Login here</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UserLogin;
