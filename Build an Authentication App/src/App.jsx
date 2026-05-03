import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Signup from './components/signup/signup.jsx'
import Login from './components/login/login.jsx'
import Main from './components/main/main.jsx'

// 1. Helper to protect the Main page
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('accessToken');
  if (!token) {
    return <Navigate to="/signup" replace />; // Send to signup if no token
  }
  return children; // Allow access if token exists
};

// 2. Helper to prevent logged-in users from seeing Login/Signup
const PublicRoute = ({ children }) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    return <Navigate to="/main" replace />; // Send to main if already logged in
  }
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route: tries to go to main, which will redirect to signup if not logged in */}
        <Route path="/" element={<Navigate to="/main" />} />

        {/* Public Routes */}
        <Route path="/signup" element={
          <PublicRoute>
            <Signup />
          </PublicRoute>
        } />
        <Route path="/login" element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } />

        {/* Protected Route */}
        <Route path="/main" element={
          <ProtectedRoute>
            <Main />
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  )
}

export default App