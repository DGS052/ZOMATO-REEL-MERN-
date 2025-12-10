import React, { useState } from 'react';
import '../../styles/home.css';
import { useNavigate } from 'react-router-dom';
import { BiArrowBack, BiSearch } from 'react-icons/bi';

const Search = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    const trending = ["Pizza", "Burger", "Sushi", "Dessert", "Pasta", "Indian"];

    return (
        <div className="home-container" style={{ padding: '20px', color: 'white' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
                <BiArrowBack
                    style={{ fontSize: '28px', cursor: 'pointer', marginRight: '16px' }}
                    onClick={() => navigate('/')}
                />
                <h2 style={{ margin: 0 }}>Search</h2>
            </div>

            <div style={{ position: 'relative', marginBottom: '32px' }}>
                <BiSearch style={{ position: 'absolute', left: '12px', top: '12px', color: '#888', fontSize: '20px' }} />
                <input
                    type="text"
                    placeholder="Search for restaurants, food..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '12px 12px 12px 40px',
                        borderRadius: '12px',
                        border: 'none',
                        backgroundColor: '#333',
                        color: 'white',
                        fontSize: '16px',
                        outline: 'none'
                    }}
                />
            </div>

            <div>
                <h3 style={{ fontSize: '18px', marginBottom: '16px', color: '#aaa' }}>Trending Now</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {trending.map(item => (
                        <span key={item} style={{
                            padding: '8px 16px',
                            backgroundColor: '#222',
                            borderRadius: '20px',
                            fontSize: '14px',
                            cursor: 'pointer',
                            border: '1px solid #444'
                        }}
                            onClick={() => setSearchTerm(item)}
                        >
                            {item}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Search;
