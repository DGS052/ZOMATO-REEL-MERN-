import React, { useEffect, useState, useRef } from 'react';
import '../../styles/home.css';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { FaHeart, FaComment, FaPaperPlane, FaBookmark } from 'react-icons/fa';
import { BiHomeAlt, BiSearch, BiPlusCircle, BiMoviePlay, BiUser } from 'react-icons/bi';

const Home = () => {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const videoRefs = useRef([]);

    const handleLike = async (videoId) => {
        try {
            await axios.post(`http://localhost:5000/api/food/like/${videoId}`, {}, {
                withCredentials: true
            });

            // Update local state to reflect the new like count
            setVideos(prevVideos => prevVideos.map(video => {
                if (video._id === videoId) {
                    return { ...video, likeCount: (video.likeCount || 0) + 1 };
                }
                return video;
            }));

            alert("Food liked!");
        } catch (error) {
            console.error("Error liking food:", error);
            if (error.response && error.response.status === 400) {
                alert("You already liked this!");
            } else {
                alert("Failed to like. Login first?");
            }
        }
    };

    const handleSave = async (videoId) => {
        try {
            await axios.post(`http://localhost:5000/api/food/save/${videoId}`, {}, {
                withCredentials: true
            });
            alert("Food saved!");
        } catch (error) {
            console.error("Error saving food:", error);
            if (error.response && error.response.status === 400) {
                alert("You already saved this!");
            } else {
                alert("Failed to save. Login first?");
            }
        }
    };
    const handleShare = (videoId) => {
        const url = `${window.location.origin}/food/${videoId}`;
        navigator.clipboard.writeText(url).then(() => {
            alert("Link copied to clipboard!");
        }).catch(err => {
            console.error("Failed to copy:", err);
            alert("Failed to copy link.");
        });
    };

    const handleComment = () => {
        alert("Comments feature is coming soon!");
    };

    useEffect(() => {
        axios.get("http://localhost:5000/api/food/feed", {
            withCredentials: true
        })
            .then(response => {
                setVideos(response.data.foodItems);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching videos:", err);
                setError("Failed to load videos. Please check your connection.");
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.6 // Play when 60% visible
        };

        const handleIntersection = (entries) => {
            entries.forEach(entry => {
                const videoElement = entry.target;
                if (entry.isIntersecting) {
                    videoElement.play().catch(error => {
                        console.log("Autoplay prevented:", error);
                    });
                } else {
                    videoElement.pause();
                    videoElement.currentTime = 0; // Reset to start when scrolled away
                }
            });
        };

        const observer = new IntersectionObserver(handleIntersection, options);

        videoRefs.current.forEach(video => {
            if (video) observer.observe(video);
        });

        // Cleanup
        return () => {
            if (videoRefs.current) {
                videoRefs.current.forEach(video => {
                    if (video) observer.unobserve(video);
                });
            }
        };
    }, [videos]);

    return (
        <div className="home-container">
            {loading && <div className="status-msg">Loading delicious food...</div>}
            {error && <div className="status-msg error">{error}</div>}
            {!loading && !error && videos.length === 0 && (
                <div className="status-msg">No food items found. Login as a restaurant to add some!</div>
            )}

            {videos.map((video, index) => (
                <div key={video._id} className="video-section">
                    <video
                        className="background-video"
                        src={video.video}
                        ref={el => videoRefs.current[index] = el}
                        loop
                        muted
                        playsInline
                    />

                    {/* Right Sidebar Icons */}
                    <div className="video-sidebar">
                        <div className="sidebar-icon" onClick={() => handleLike(video._id)}>
                            <FaHeart className="icon" />
                            <span className="icon-count">{video.likeCount || 0}</span>
                        </div>
                        <div className="sidebar-icon" onClick={handleComment}>
                            <FaComment className="icon" />
                            <span className="icon-count">248</span>
                        </div>
                        <div className="sidebar-icon" onClick={() => handleSave(video._id)}>
                            <FaBookmark className="icon" />
                            <span className="icon-count">Save</span>
                        </div>
                        <div className="sidebar-icon" onClick={() => handleShare(video._id)}>
                            <FaPaperPlane className="icon" />
                            <span className="icon-count">Share</span>
                        </div>
                    </div>

                    <div className="video-overlay">
                        <h2 className="video-title">{video.foodPartner ? video.foodPartner.name : video.name}</h2>
                        <p className="video-description">{video.description}</p>

                        {/* Conditionally render button based on partner availability */}
                        {video.foodPartner ? (
                            <Link
                                className="visit-store-btn"
                                to={"/food-partner/" + video.foodPartner._id}
                            >
                                Visit Store
                            </Link>
                        ) : (
                            <button
                                className="visit-store-btn"
                                style={{ backgroundColor: '#666', cursor: 'not-allowed' }}
                                onClick={(e) => {
                                    e.preventDefault();
                                    alert("Store details are not available for this item.");
                                }}
                            >
                                Store Unknown
                            </button>
                        )}
                    </div>
                </div>
            ))}

            {/* Bottom Navigation */}
            <div className="bottom-nav">
                <Link to="/" className="nav-item active"><BiHomeAlt /></Link>
                <Link to="/search" className="nav-item"><BiSearch /></Link>
                <Link to="/create-food" className="nav-item"><BiPlusCircle style={{ fontSize: '32px', color: '#ef4f5f' }} /></Link>
                <Link to="/reels" className="nav-item"><BiMoviePlay /></Link>
                <Link to="/user/login" className="nav-item"><BiUser /></Link>
            </div>
        </div>
    );
};

export default Home;