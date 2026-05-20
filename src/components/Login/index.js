import {useState} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

const Login = ({history}) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [showError, setShowError] = useState(false)

  const token = Cookies.get('jwt_token')
  if (token !== undefined) {
    return <Redirect to="/" />
  }

  const handleLogin = async () => {
    const userDetails = {username, password}
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch('https://apis.ccbp.in/login', options)
      const data = await response.json()

      if (response.ok) {
        Cookies.set('jwt_token', data.jwt_token, {expires: 30})
        localStorage.setItem('username', username)
        localStorage.setItem('password', password)
        history.replace('/')
      } else {
        setErrorMsg(data.error_msg)
        setShowError(true)
      }
    } catch (err) {
      setErrorMsg('Something went wrong. Please try again.')
      setShowError(true)
    }
  }

  const handleKeyDown = e => {
    if (e.key === 'Enter') handleLogin()
  }

  return (
    <div className="login-page">
      <div className="login-bg">
        <div className="login-overlay">
          <span style={{color: '#D81F26', fontSize: '40px', fontWeight: '900', letterSpacing: '-2px', fontFamily: 'serif'}}>
  MOVIES
</span>
          <div className="login-form-container">
            <h1 className="login-title">Sign In</h1>
            <div className="form-group">
              <label className="form-label" htmlFor="username">
                Username
              </label>
              <input
                id="username"
                type="text"
                className="form-input"
                placeholder="Enter your username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                className="form-input"
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
            {showError && <p className="error-msg">*{errorMsg}</p>}
            <button
              type="button"
              className="login-btn"
              onClick={handleLogin}
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
