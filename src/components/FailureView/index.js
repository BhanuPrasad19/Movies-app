const FailureView = ({onRetry}) => (
  <div className="failure-view-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/movies-app/failure-view.png"
      alt="failure view"
      className="failure-view-img"
    />
    <h1 className="failure-title">Something Went Wrong.</h1>
    <p className="failure-desc">
      We are having some trouble to complete your request. Please try again.
    </p>
    <button type="button" className="try-again-btn" onClick={onRetry}>
      Try Again
    </button>
  </div>
)

export default FailureView
