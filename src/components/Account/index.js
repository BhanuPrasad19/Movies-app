import Cookies from 'js-cookie'
import Header from '../Header'
import Footer from '../Footer'

const Account = ({history}) => {
  const username = localStorage.getItem('username') || ''
  const password = localStorage.getItem('password') || ''
  const maskedPassword = password ? '*'.repeat(password.length) : '••••••••'

  const handleLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <div className="account-page">
      <Header />
      <div className="account-container">
        <h1 className="account-title">Account</h1>

        <div className="account-section">
          <p className="account-section-title">Member Details</p>
          <div className="account-info-row">
            <span className="account-label">Username:</span>
            <span className="account-value">{username}</span>
          </div>
          <div className="account-info-row">
            <span className="account-label">Password:</span>
            <span className="account-value">{maskedPassword}</span>
          </div>
        </div>

        <div className="account-section">
          <p className="account-section-title">Plan Details</p>
          <div className="account-info-row">
            <span className="account-label">Premium</span>
            <span className="plan-badge">Ultra HD</span>
          </div>
        </div>

        <button
          type="button"
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
      <Footer />
    </div>
  )
}

export default Account
