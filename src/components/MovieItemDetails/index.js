import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import {ClipLoader} from 'react-spinners'
import {format} from 'date-fns'
import Header from '../Header'
import Footer from '../Footer'
import FailureView from '../FailureView'

const STATUS = {LOADING: 'loading', SUCCESS: 'success', FAILURE: 'failure'}

const MovieItemDetails = ({match, history}) => {
  const [movieDetails, setMovieDetails] = useState(null)
  const [status, setStatus] = useState(STATUS.LOADING)

  const {id} = match.params
  const token = Cookies.get('jwt_token')

  const fetchMovieDetails = async () => {
    setStatus(STATUS.LOADING)
    try {
      const response = await fetch(
        `https://apis.ccbp.in/movies-app/movies/${id}`,
        {headers: {Authorization: `Bearer ${token}`}},
      )
      if (response.ok) {
        const data = await response.json()
        const d = data.movie_details
        setMovieDetails({
          id: d.id,
          title: d.title,
          overview: d.overview,
          adult: d.adult,
          backdropPath: d.backdrop_path,
          budget: d.budget,
          genres: d.genres,
          languages: d.spoken_languages,
          releaseDate: d.release_date,
          runtime: d.runtime,
          similarMovies: d.similar_movies.map(m => ({
            id: m.id,
            title: m.title,
            posterPath: m.poster_path,
          })),
          voteAverage: d.vote_average,
          voteCount: d.vote_count,
        })
        setStatus(STATUS.SUCCESS)
      } else {
        setStatus(STATUS.FAILURE)
      }
    } catch {
      setStatus(STATUS.FAILURE)
    }
  }

  useEffect(() => {
    fetchMovieDetails()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const formatRuntime = mins => {
    const h = Math.floor(mins / 60)
    const m = mins % 60
    return `${h}h ${m}m`
  }

  const formatReleaseDate = dateStr => {
    try {
      return format(new Date(dateStr), 'do MMMM yyyy')
    } catch {
      return dateStr
    }
  }

  const renderContent = () => {
    if (status === STATUS.LOADING) {
      return (
        <div
          className="loader-container"
          data-testid="loader"
          style={{minHeight: '100vh'}}
        >
          <ClipLoader color="#D81F26" size={50} />
        </div>
      )
    }

    if (status === STATUS.FAILURE) {
      return (
        <div style={{minHeight: '100vh', display: 'flex', alignItems: 'center'}}>
          <FailureView onRetry={fetchMovieDetails} />
        </div>
      )
    }

    const {
      title,
      overview,
      adult,
      backdropPath,
      budget,
      genres,
      languages,
      releaseDate,
      runtime,
      similarMovies,
      voteAverage,
      voteCount,
    } = movieDetails

    const censorRating = adult ? 'A' : 'U/A'

    return (
      <>
        {/* Hero */}
        <div className="movie-details-hero">
          <div
            className="movie-details-hero-bg"
            style={{backgroundImage: `url(${backdropPath})`}}
          />
          <div className="movie-details-gradient" />
          <div className="movie-details-content">
            <h1 className="movie-details-title">{title}</h1>
            <div className="movie-meta">
              <span className="movie-duration">{formatRuntime(runtime)}</span>
              <span className="movie-censor">{censorRating}</span>
              <span className="movie-year">
                {releaseDate ? releaseDate.split('-')[0] : ''}
              </span>
            </div>
            <p className="movie-details-overview">{overview}</p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="movie-info-section">
          <div className="movie-info-grid">
            <div className="movie-info-block">
              <h3>Genres</h3>
              <div className="movie-info-items">
                {genres.map(g => (
                  <span key={g.id} className="movie-info-item">
                    {g.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="movie-info-block">
              <h3>Audio Available</h3>
              <div className="movie-info-items">
                {languages.map(l => (
                  <span key={l.id} className="movie-info-item">
                    {l.english_name}
                  </span>
                ))}
              </div>
            </div>

            <div className="movie-info-block">
              <h3>Rating Count</h3>
              <p className="movie-info-text">{voteCount}</p>
            </div>

            <div className="movie-info-block">
              <h3>Rating Average</h3>
              <p className="movie-info-text">{voteAverage}</p>
            </div>

            <div className="movie-info-block">
              <h3>Budget</h3>
              <p className="movie-info-text">{budget}</p>
            </div>

            <div className="movie-info-block">
              <h3>Release Date</h3>
              <p className="movie-info-text">{formatReleaseDate(releaseDate)}</p>
            </div>
          </div>
        </div>

        {/* Similar Movies */}
        {similarMovies.length > 0 && (
          <div className="similar-movies-section">
            <h2 className="similar-title">More like this</h2>
            <div className="similar-grid">
              {similarMovies.map(m => (
                <img
                  key={m.id}
                  src={m.posterPath}
                  alt={m.title}
                  className="similar-img"
                  onClick={() => history.push(`/movies/${m.id}`)}
                />
              ))}
            </div>
          </div>
        )}

        <Footer />
      </>
    )
  }

  return (
    <div className="movie-details-page">
      <Header />
      {renderContent()}
    </div>
  )
}

export default MovieItemDetails
