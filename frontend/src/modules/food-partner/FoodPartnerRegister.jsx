import React from 'react';
import '../../styles/auth.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FoodPartnerRegister = () => {
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const contactName = form.contactName.value;
        const email = form.email.value;
        const password = form.password.value;
        const phone = form.phone.value;
        const address = form.address.value;

        try {
            await axios.post("http://localhost:5000/api/auth/foodpartner/register", {
                name,
                contactName,
                email,
                phone,
                address,
                password
            }, {
                withCredentials: true
            });
            navigate("/food-partner/login");
        } catch (error) {
            console.error("Registration failed", error);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <span className="role-badge">Partner</span>
                    <h2 className="auth-title">Become a Partner</h2>
                    <p className="auth-subtitle">Grow your business with Zomato</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Restaurant Name</label>
                        <input className="form-input" type="text" placeholder="Tasty Bites" name="name" required />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Owner Name</label>
                        <input className="form-input" type="text" placeholder="Jane Smith" name="contactName" required />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input className="form-input" type="email" placeholder="partner@example.com" name="email" required />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Phone Number</label>
                        <input className="form-input" type="tel" placeholder="9876543210" name="phone" required />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Restaurant Address</label>
                        <input className="form-input" type="text" placeholder="123 Food Street, City" name="address" required />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input className="form-input" type="password" placeholder="••••••••" name="password" required />
                    </div>

                    <button className="submit-btn" type="submit">Register Restaurant</button>

                    <div className="auth-footer">
                        Already a partner? <Link to="/food-partner/login" className="auth-link">Log in here</Link>
                    </div>

                    <div className="auth-switch">
                        Looking for food? <Link to="/user/register" className="auth-link">Register as User</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FoodPartnerRegister;
