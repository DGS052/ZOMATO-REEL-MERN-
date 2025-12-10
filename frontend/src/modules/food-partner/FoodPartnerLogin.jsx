import React from 'react';
import '../../styles/auth.css';
import { Link } from 'react-router-dom';

import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FoodPartnerLogin = () => {
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        try {
            await axios.post("http://localhost:5000/api/auth/foodpartner/login", {
                email,
                password
            }, {
                withCredentials: true
            });
            // Assuming there is a dashboard route for partners
            navigate("/create-food");
        } catch (error) {
            console.error("Login failed", error);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <span className="role-badge">Partner</span>
                    <h2 className="auth-title">Partner Login</h2>
                    <p className="auth-subtitle">Manage your restaurant and orders</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input className="form-input" type="email" placeholder="partner@example.com" name="email" required />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input className="form-input" type="password" placeholder="••••••••" name="password" required />
                    </div>

                    <button className="submit-btn" type="submit">Dashboard Login</button>

                    <div className="auth-footer">
                        Want to partner with us? <Link to="/food-partner/register" className="auth-link">Register now</Link>
                    </div>

                    <div className="auth-switch">
                        Not a partner? <Link to="/user/login" className="auth-link">Login as User</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FoodPartnerLogin;
