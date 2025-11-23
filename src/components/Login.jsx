import { useState } from 'react'
import AdminPinModal from './AdminPinModal'
import { ADMIN_CONFIG, isAdmin } from '../config/admin'
import { API_ENDPOINTS } from '../config/api'
import './Login.css'

function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showAdminPin, setShowAdminPin] = useState(false)
  const [pendingUserData, setPendingUserData] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(API_ENDPOINTS.AUTH.LOGIN, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      })

      const data = await response.json()

      if (response.ok) {
        // Store token
        localStorage.setItem('lpuLiveToken', data.token)
        
        // Check if user is admin
        if (isAdmin(username)) {
          // Show PIN verification modal for admin
          setPendingUserData(data.user)
          setShowAdminPin(true)
          setLoading(false)
        } else {
          // Regular user - login directly
          onLogin(data.user)
        }
      } else {
        setError(`⚠ ${data.error}`)
      }
    } catch (error) {
      setError('⚠ Connection error. Please make sure the server is running.')
    } finally {
      if (!isAdmin(username)) {
        setLoading(false)
      }
    }
  }

  const handleAdminPinVerify = (pin) => {
    if (pin === ADMIN_CONFIG.pin) {
      // PIN correct - grant admin access
      const adminUser = {
        ...pendingUserData,
        isAdmin: true
      }
      setShowAdminPin(false)
      onLogin(adminUser)
    } else {
      // PIN incorrect
      setError('⚠ Incorrect PIN. Admin access denied.')
      setShowAdminPin(false)
      setLoading(false)
      localStorage.removeItem('lpuLiveToken')
    }
  }

  const handleAdminPinCancel = () => {
    setShowAdminPin(false)
    setLoading(false)
    localStorage.removeItem('lpuLiveToken')
    setError('Admin verification cancelled')
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo">
            <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
            </svg>
          </div>
          <h1>LPU Live</h1>
          <p>Real-Time University Chat Platform</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username (Registration Number)</label>
            <input
              id="username"
              type="text"
              placeholder="e.g., 12309977"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="login-footer">
          <p>First time login? Your password is the same as your registration number</p>
          <p className="hint">You can change it later in settings</p>
        </div>
      </div>

      <div className="developer-section">
        <h2 className="developer-title">LPU Live</h2>
        <p className="developer-subtitle">Connecting LPU Students</p>
        
        <p className="developed-by">Developed with ❤️ by</p>
        
        <div className="developers-grid">
          <div className="developer-card">
            <div className="developer-icon">💻</div>
            <div className="developer-info">
              <h3 className="developer-name">Vamsi Siva Ganesh</h3>
              <p className="developer-role">Co-Developer</p>
            </div>
            <a 
              href="https://www.linkedin.com/in/vamsi-siva-ganesh/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="linkedin-link"
              aria-label="Vamsi's LinkedIn"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
            </a>
          </div>

          <div className="developer-card">
            <div className="developer-icon">🚀</div>
            <div className="developer-info">
              <h3 className="developer-name">Gunda Venkatasai</h3>
              <p className="developer-role">Lead Developer</p>
            </div>
            <a 
              href="https://www.linkedin.com/in/gunda-venkatasai/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="linkedin-link"
              aria-label="Gunda's LinkedIn"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
            </a>
          </div>

          <div className="developer-card">
            <div className="developer-icon">💻</div>
            <div className="developer-info">
              <h3 className="developer-name">Sreekar Mamidipaka</h3>
              <p className="developer-role">Co-Developer</p>
            </div>
            <a 
              href="https://www.linkedin.com/in/sreekar-m-327401297/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="linkedin-link"
              aria-label="Sreekar's LinkedIn"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="copyright">
          <p>© 2025 LPU Live. All rights reserved. • Made for LPU Students</p>
        </div>
      </div>

      <AdminPinModal 
        isOpen={showAdminPin}
        onVerify={handleAdminPinVerify}
        onCancel={handleAdminPinCancel}
        adminName={ADMIN_CONFIG.name}
      />
    </div>
  )
}

export default Login
