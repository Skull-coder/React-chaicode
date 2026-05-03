import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './login.css' // Ensure this contains the CSS below

function Login() {
    const [message, setMessage] = useState('')
    const [success, setSuccess] = useState(null)
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    })

    const navigate = useNavigate()

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await fetch('https://api.freeapi.app/api/v1/users/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })
            const data = await response.json()

            if (response.ok) {
                const accessToken = data.data.accessToken
                const refreshToken = data.data.refreshToken
                if (accessToken && refreshToken) {
                    localStorage.setItem('accessToken', accessToken)
                    localStorage.setItem('refreshToken', refreshToken)

                } else {
                    console.error('Tokens not found in response')
                }
            }

            setSuccess(data.success)
            setMessage(data.message)

            navigate('/main');
        } catch (error) {
            console.error('Error:', error)
        }
    }

    return (
        <div className="auth-container">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>Welcome Back</h1>
                <p className="subtitle">Please enter your credentials to login</p>
                <p style={{ color: success ? 'green' : 'red' }} >{message}</p>
                <div className="input-wrapper">
                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        required
                        onChange={handleChange}
                    />
                </div>

                <div className="input-wrapper">
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        required
                        onChange={handleChange}
                    />
                </div>

                <button type="submit" className="submit-btn">Login</button>

                <p className="footer-text">
                    Don't have an account? <Link to="/signup">Sign up</Link>
                </p>
            </form>
        </div>
    )
}

export default Login