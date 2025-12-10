import React from 'react';
import '../../styles/home.css';
import { useNavigate } from 'react-router-dom';
import { BiArrowBack, BiMoviePlay } from 'react-icons/bi';

const Reels = () => {
    const navigate = useNavigate();

    return (
        <div className="home-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white', textAlign: 'center' }}>
            <div style={{ position: 'absolute', top: '24px', left: '20px' }}>
                <BiArrowBack
                    style={{ fontSize: '28px', cursor: 'pointer' }}
                    onClick={() => navigate('/')}
                />
            </div>

            <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: '#ef4f5f',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px',
                boxShadow: '0 4px 15px rgba(239, 79, 95, 0.4)'
            }}>
                <BiMoviePlay style={{ fontSize: '40px', color: 'white' }} />
            </div>

            <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Reels Experience</h2>
            <p style={{ color: '#aaa', maxWidth: '300px', lineHeight: '1.5' }}>
                We are curating the best short food videos for you. This feature will be available in the next update!
            </p>
        </div>
    );
};

export default Reels;
