import React, { useState, useEffect } from 'react'
import LoginScreen from './components/LoginScreen'
import Dashboard from './components/Dashboard'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [token, setToken] = useState(null)

  useEffect(() => {
    // Check if user is already logged in
    const savedToken = localStorage.getItem('solver_token')
    if (savedToken) {
      setToken(savedToken)
      setIsLoggedIn(true)
    }
  }, [])

  const handleLogin = (newToken) => {
    setToken(newToken)
    setIsLoggedIn(true)
    localStorage.setItem('solver_token', newToken)
  }

  const handleLogout = () => {
    setToken(null)
    setIsLoggedIn(false)
    localStorage.removeItem('solver_token')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {!isLoggedIn ? (
        <LoginScreen onLogin={handleLogin} />
      ) : (
        <Dashboard token={token} onLogout={handleLogout} />
      )}
    </div>
  )
}

export default App


