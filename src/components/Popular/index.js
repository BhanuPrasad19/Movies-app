import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import {BeatLoader} from 'react-spinners'
import Header from '../Header'
import Footer from '../Footer'
import FailureView from '../FailureView'

const STATUS = {LOADING: 'loading', SUCCESS: 'success', FAILURE: 'failure'}
const MOVIES_PER_PAGE = 12

const Popular = ({history}) => {
  const [movies, setMovies] = useState([])
  const [status, setStatus] = useState(STATUS.LOADING)
  const [currentPage, setCurrentPage] = useState(1)

  const token = Cookies.get('jwt_token')

  const fetchPopular = async () => {
    setStatus(STATUS.LOADING)
    try {
      const response = await fetch(
        'https://apis.ccbp.in/movies-app/popular-movies',
        {headers: {Authorization: `Bearer ${token}`}},
      )
      if (response.ok) {
        const data = await response.json()
        setMovies(
          data.results.map(m => ({
            id: m.id,
            title: m.title,
            posterPath: m.poster_path,
          })),
        )
        setStatus(STATUS.SUCCESS)
      } else {
        setStatus(STATUS.FAILURE)
      }
    } catch {
      setStatus(STATUS.FAILURE)
    }
  }

  useEffect(() => {
    fetchPopular()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const totalPages = Math.ceil(movies.length / MOVIES_PER_PAGE)
  const paginatedMovies = movies.slice(
    (currentPage - 1) * MOVIES_PER_PAGE,
    currentPage * MOVIES_PER_PAGE,
  )

  const renderContent = () => {
    if (status === STATUS.LOADING) {
      return (
        <div className="loader-container" data-testid="loader">
          <BeatLoader color="#D81F26" size={15} />
        </div>
      )
    }

    if (status === STATUS.FAILURE) {
      return <FailureView onRetry={fetchPopular} />
    }

    return (
      <>
        <div className="movies-grid">
          {paginatedMovies.map(movie => (
            <div
              key={movie.id}
              className="movies-grid-card"
              data-testid="movieItem"
              onClick={() => history.push(`/movies/${movie.id}`)}
            >
              <img
                src={movie.posterPath}
                alt={movie.title}
                className="movies-grid-img"
              />
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="pagination-container">
            <button
              type="button"
              className="pagination-btn"
              onClick={() => setCurrentPage(p => p - 1)}
              disabled={currentPage === 1}
            >
              ‹ Prev
            </button>
            <span className="pagination-info">
              {currentPage} / {totalPages}
            </span>
            <button
              type="button"
              className="pagination-btn"
              onClick={() => setCurrentPage(p => p + 1)}
              disabled={currentPage === totalPages}
            >
              Next ›
            </button>
          </div>
        )}
      </>
    )
  }

  return (
    <div className="popular-page">
      <Header />
      <div className="page-heading-section">
        <h1 className="page-heading">Popular</h1>
      </div>
      {renderContent()}
      <Footer />
    </div>
  )
}

export default Popular
