import { useNavigate } from 'react-router-dom'

const Logout = () => {
    const navigate = useNavigate();

    async function logoutUser() {
        const accessToken = localStorage.getItem("accessToken");
        try {
            const response = await fetch(
                "https://api.freeapi.app/api/v1/users/logout",
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                }
            );

            const data = await response.json();
            console.log(data);

            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");

            navigate("/login");
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <button 
            onClick={() => {
                logoutUser();
            }}
            style={{
                backgroundColor: '#ef4444', // Red color often used for destructive/logout actions
                color: '#ffffff',
                padding: '10px 20px',
                border: 'none',
                borderRadius: '6px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'background-color 0.2s',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#dc2626'} // Hover effect
            onMouseOut={(e) => e.target.style.backgroundColor = '#ef4444'}  // Reset hover effect
        >
            Logout
        </button>
    )
}

export default Logout