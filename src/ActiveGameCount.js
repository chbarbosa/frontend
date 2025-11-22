// frontend/src/ActiveGameCount.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

// IMPORTANT: Define the base URL for your Node.js backend (port 3000)
const API_URL = 'http://localhost:3001'; 

function ActiveGameCount() {
    const [count, setCount] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchGameCount = async () => {
            try {
                // Call the API endpoint we created in the Node.js server
                const response = await axios.get(`${API_URL}/api/games/count`);
                
                // Set the count from the response data
                setCount(response.data.count);
                setError(null);
            } catch (err) {
                console.error("Connection Error:", err);
                setError("Failed to connect to backend server on port 3001.");
            } finally {
                setLoading(false);
            }
        };

        fetchGameCount();
    }, []); // Empty dependency array ensures it runs only once on mount

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
            <h2>📊 Game Status Check</h2>
            {loading && <p>Loading current game count...</p>}
            {error && <p style={{ color: 'red' }}>Error: {error}</p>}
            
            {count !== null && !loading && (
                <p>
                    There are **{count}** current games being played! 
                    (IDs have 10 unique codes)
                </p>
            )}
            <p style={{ fontSize: '0.8em', color: '#666' }}>
                *Data fetched from Node.js (port 3001) 
                which pulled from json-server (port 3002).
            </p>
        </div>
    );
}

export default ActiveGameCount;