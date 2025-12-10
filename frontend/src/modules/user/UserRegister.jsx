import React from 'react';
import '../../styles/auth.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'


const UserRegister = () => {
    const navigate = useNavigate();
    const [error, setError] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const fullName = e.target.fullName.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        try {
            const response = await axios.post("http://localhost:5000/api/auth/user/register", {
                fullName,
                email,
                password
            }, {
                withCredentials: true
            })

            console.log(response.data)
            navigate("/user/login")
        } catch (error) {
            console.error("Registration failed", error);
            setError(error.response?.data?.message || "Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    }




    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h2 className="auth-title">Create Account</h2>
                    <p className="auth-subtitle">Sign up to explore the best food around you</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {error && <div style={{ color: 'red', marginBottom: '10px', textAlign: 'center' }}>{error}</div>}
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input className="form-input" type="text" placeholder="John Doe" name="fullName" />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input className="form-input" type="email" placeholder="john@example.com" name="email" />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input className="form-input" type="password" placeholder="••••••••" name="password" />
                    </div>

                    <button className="submit-btn" type="submit" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>

                    <div className="auth-footer">
                        Already have an account? <Link to="/user/login" className="auth-link">Log in</Link>
                    </div>

                    <div className="auth-switch">
                        Restaurant owner? <Link to="/food-partner/register" className="auth-link">Register as Partner</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UserRegister;
