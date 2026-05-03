import { useState, useEffect } from 'react'
import Logout from '../logout/logout.jsx'

const Main = () => {
    const [userData, setUserData] = useState({});

    useEffect(() => {
        const accessToken = localStorage.getItem('accessToken');
        async function getCurrentUser() {
            try {
                const response = await fetch(
                    "https://api.freeapi.app/api/v1/users/current-user",
                    {
                        method: "GET",
                        headers: {
                            "Authorization": `Bearer ${accessToken}`,
                            "Content-Type": "application/json"
                        }
                    }
                );
    
                const data = await response.json();
                setUserData(data.data);
                console.log(data);
            } catch (err) {
                console.error("Error:", err);
            }
        }
    
        getCurrentUser();
    }, [])

    return (
        <div style={{
            maxWidth: '500px',
            margin: '60px auto',
            padding: '30px',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            textAlign: 'center'
        }}>
            <h1 style={{
                color: '#1f2937',
                fontSize: '28px',
                marginBottom: '24px',
                fontWeight: '700'
            }}>
                Welcome to the Main Dashboard!
            </h1>
            
            <div style={{
                backgroundColor: '#f3f4f6',
                padding: '20px',
                borderRadius: '8px',
                marginBottom: '24px',
                textAlign: 'left'
            }}>
                <p style={{ margin: '12px 0', fontSize: '16px', color: '#4b5563' }}>
                    <span style={{ fontWeight: '600', color: '#111827', display: 'inline-block', width: '90px' }}>Username:</span> 
                    {userData.username || 'Loading...'}
                </p>
                <p style={{ margin: '12px 0', fontSize: '16px', color: '#4b5563' }}>
                    <span style={{ fontWeight: '600', color: '#111827', display: 'inline-block', width: '90px' }}>Email:</span> 
                    {userData.email || 'Loading...'}
                </p>
                <p style={{ margin: '12px 0', fontSize: '16px', color: '#4b5563', textTransform: 'capitalize' }}>
                    <span style={{ fontWeight: '600', color: '#111827', display: 'inline-block', width: '90px' }}>Role:</span> 
                    {userData.role || 'Loading...'}
                </p>
            </div>

            <Logout />
        </div>
    )
}

export default Main