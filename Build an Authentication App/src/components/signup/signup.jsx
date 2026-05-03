import { useState } from 'react'
import './signup.css'
import { Link } from 'react-router-dom'

function Signup() {

    const [message, setMessage] = useState('')
    const [success, setSuccess] = useState(null)

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        role: '',
        password: ''
    })

    // handle input change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }


    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await fetch('https://api.freeapi.app/api/v1/users/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })

            const data = await response.json()
            setSuccess(data.success)
            setMessage(data.message)
            console.log('Response:', data)
        } catch (error) {
            console.error('Error:', error)
        }
    }

    return (
        <div className="auth-container">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>Create Account</h1>
                <p className="subtitle">Please fill in the details to register</p>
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
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        required
                        onChange={handleChange}
                    />
                </div>

                <div className="input-wrapper">
                    <input
                        type="text"
                        name="role"
                        placeholder="Role (e.g. ADMIN, USER)"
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

                <button type="submit" className="submit-btn">Signup</button>

                <p className="footer-text">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </form>
        </div>
    )
}

export default Signup