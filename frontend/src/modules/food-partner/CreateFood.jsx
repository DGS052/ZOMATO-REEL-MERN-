import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './CreateFood.css';

const CreateFood = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        video: null
    });
    const [videoPreview, setVideoPreview] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({
                ...prev,
                video: file
            }));
            const url = URL.createObjectURL(file);
            setVideoPreview(url);
        }
    };

    const handleRemoveVideo = () => {
        setFormData(prev => ({ ...prev, video: null }));
        if (videoPreview) {
            URL.revokeObjectURL(videoPreview);
            setVideoPreview(null);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const submitData = new FormData();
        submitData.append('name', formData.name);
        submitData.append('description', formData.description);
        submitData.append("video", formData.video);

        console.log('Form Data:', submitData);
        try {
            const response = await axios.post("http://localhost:5000/api/food", submitData, {
                withCredentials: true,
            });
            console.log(response.data);
            navigate("/");
            alert('Food item created successfully!');
        } catch (error) {
            console.error("Error creating food:", error);
            if (error.response && error.response.status === 401) {
                alert("Session expired or invalid type. Please login as a Food Partner.");
                navigate("/food-partner/login");
            } else {
                alert("Failed to create food item.");
            }
        }
    };

    return (
        <div className="create-food-container">
            <div className="create-food-form-wrapper">
                <h1 className="form-title">Add New Food Item</h1>
                <p className="form-subtitle">Share your culinary masterpiece with the world</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name" className="form-label">Dish Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            className="form-input"
                            placeholder="e.g. Butter Chicken"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description" className="form-label">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            className="form-textarea"
                            placeholder="Describe the taste, ingredients, and story..."
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Food Video</label>
                        {!videoPreview ? (
                            <div className="file-input-wrapper">
                                <div className="upload-icon-container">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="feather feather-upload-cloud"
                                    >
                                        <polyline points="16 16 12 12 8 16"></polyline>
                                        <line x1="12" y1="12" x2="12" y2="21"></line>
                                        <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"></path>
                                        <polyline points="16 16 12 12 8 16"></polyline>
                                    </svg>
                                </div>
                                <span className="file-input-text">Click to upload video</span>
                                <span className="file-input-subtext">MP4, WebM or Ogg (Max 100MB)</span>
                                <input
                                    type="file"
                                    id="video"
                                    name="video"
                                    accept="video/*"
                                    className="hidden-input"
                                    onChange={handleFileChange}
                                    required
                                />
                            </div>
                        ) : (
                            <div className="preview-container">
                                <video
                                    src={videoPreview}
                                    controls
                                    className="video-preview"
                                />
                                <button
                                    type="button"
                                    onClick={handleRemoveVideo}
                                    className="remove-btn"
                                >
                                    Remove video
                                </button>
                            </div>
                        )}
                    </div>

                    <button type="submit" className="submit-btn">
                        Create Food Item
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateFood;