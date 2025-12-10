import React from 'react';
import '../../styles/profile.css';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';


const Profile = () => {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`http://localhost:5000/api/food-partner/${id}`, {
            withCredentials: true
        })
            .then((response) => {
                setProfile(response.data.foodPartner);
                setVideos(response.data.foodPartner.foodItems || []);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching profile:", err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="profile-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Loading...</div>;
    if (!profile) return <div className="profile-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Partner not found</div>;

    return (
        <div className="profile-container">
            <div className="profile-header">
                <div className="profile-info-row">
                    <div className="profile-avatar">
                        {profile.name ? profile.name.charAt(0) : '?'}
                    </div>
                    <div className="profile-details">
                        <div className="profile-badge">
                            {profile.name}
                        </div>
                        <div className="profile-badge">
                            {profile.address || "No address provided"}
                        </div>
                    </div>
                </div>

                <div className="profile-stats">
                    <div className="stat-item">
                        <span className="stat-label">total meals</span>
                        <span className="stat-value">{videos.length}</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">customer serve</span>
                        <span className="stat-value">15K</span>
                    </div>
                </div>
            </div>

            <div className="profile-videos-grid">
                {videos.map((v, index) => (
                    <div key={v._id || index} className="grid-video-item">
                        <video
                            src={v.video}
                            className="grid-video"
                            muted
                            loop
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Profile;