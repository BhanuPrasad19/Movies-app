import {Link} from 'react-router-dom'

const NotFound = () => (
  <div className="not-found-page">
    <img
      src="https://assets.ccbp.in/frontend/react-js/movies-app/not-found-img.png"
      alt="not found"
      className="not-found-img"
    />
    <h1 className="not-found-title">Lost Your Way?</h1>
    <p className="not-found-desc">
      we are sorry, the page you requested could not be found. Please go back to
      the homepage.
    </p>
    <Link to="/" style={{textDecoration: 'none'}}>
      <button type="button" className="try-again-btn">
        Go Home
      </button>
    </Link>
  </div>
)

export default NotFound
