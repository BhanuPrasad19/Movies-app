import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import {BeatLoader} from 'react-spinners'
import {HiOutlineSearch} from 'react-icons/hi'
import {withRouter} from 'react-router-dom'
import Header from '../Header'
import Footer from '../Footer'
import FailureView from '../FailureView'

const STATUS = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  FAILURE: 'failure',
}
const MOVIES_PER_PAGE = 12

const Search = ({history, location}) => {
  const [searchValue, setSearchValue] = useState('')
  const [movies, setMovies] = useState([])
  const [status, setStatus] = useState(STATUS.IDLE)
  const [currentPage, setCurrentPage] = useState(1)
  const [lastSearched, setLastSearched] = useState('')

  const token = Cookies.get('jwt_token')

  // Parse query from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const q = params.get('query')
    if (q) {
      setSearchValue(q)
      fetchSearch(q)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchSearch = async (query) => {
    const q = query || searchValue
    if (!q.trim()) return
    setStatus(STATUS.LOADING)
    setLastSearched(q)
    setCurrentPage(1)
    try {
      const response = await fetch(
        `https://apis.ccbp.in/movies-app/movies-search?search=${q}`,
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

  const handleSearch = () => {
    if (searchValue.trim()) {
      history.push(`/search?query=${searchValue.trim()}`)
      fetchSearch(searchValue)
    }
  }

  const handleKeyDown = e => {
    if (e.key === 'Enter') handleSearch()
  }

  const totalPages = Math.ceil(movies.length / MOVIES_PER_PAGE)
  const paginatedMovies = movies.slice(
    (currentPage - 1) * MOVIES_PER_PAGE,
    currentPage * MOVIES_PER_PAGE,
  )

  const renderContent = () => {
    if (status === STATUS.IDLE) {
      return (
        <div className="search-initial">
          <p className="search-initial-text">
            Search for movies you love...
          </p>
        </div>
      )
    }

    if (status === STATUS.LOADING) {
      return (
        <div className="loader-container" data-testid="loader">
          <BeatLoader color="#D81F26" size={15} />
        </div>
      )
    }

    if (status === STATUS.FAILURE) {
      return <FailureView onRetry={() => fetchSearch(lastSearched)} />
    }

    if (movies.length === 0) {
      return (
        <div className="search-empty-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/movies-app/no-movies-img.png"
            alt="no movies"
            className="search-empty-img"
          />
          <h1 className="search-empty-title">No Results Found</h1>
          <p className="search-empty-desc">
            Your search for {lastSearched} did not find any matches.
          </p>
        </div>
      )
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
    <div className="search-page">
      <Header />
      <div className="page-heading-section">
        {/* Search bar visible inline on this page too */}
        <div style={{display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px'}}>
          <input
            type="text"
            className="form-input"
            placeholder="Search movies..."
            value={searchValue}
            onChange={e => setSearchValue(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{maxWidth: '400px', background: 'rgba(255,255,255,0.08)'}}
          />
          <button
            type="button"
            className="header-search-btn"
            data-testid="searchButton"
            onClick={handleSearch}
            style={{fontSize: '24px', color: '#ffffff'}}
          >
            <HiOutlineSearch />
          </button>
        </div>

        {status === STATUS.SUCCESS && movies.length > 0 && (
          <h1 className="page-heading">
            Results for &quot;{lastSearched}&quot;
          </h1>
        )}
      </div>

      {renderContent()}
      <Footer />
    </div>
  )
}

export default withRouter(Search)
