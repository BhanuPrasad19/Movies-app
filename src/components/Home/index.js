import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import {BeatLoader} from 'react-spinners'
import Header from '../Header'
import Footer from '../Footer'
import ReactSlickSlider from '../ReactSlickSlider'
import FailureView from '../FailureView'

const STATUS = {LOADING: 'loading', SUCCESS: 'success', FAILURE: 'failure'}

const Home = ({history}) => {
  const [trendingMovies, setTrendingMovies] = useState([])
  const [originalsMovies, setOriginalsMovies] = useState([])
  const [topRatedMovies, setTopRatedMovies] = useState([])
  const [heroBg, setHeroBg] = useState(null)

  const [trendingStatus, setTrendingStatus] = useState(STATUS.LOADING)
  const [originalsStatus, setOriginalsStatus] = useState(STATUS.LOADING)
  const [topRatedStatus, setTopRatedStatus] = useState(STATUS.LOADING)
  const [heroStatus, setHeroStatus] = useState(STATUS.LOADING)

  const token = Cookies.get('jwt_token')

  const fetchOriginals = async () => {
    setOriginalsStatus(STATUS.LOADING)
    setHeroStatus(STATUS.LOADING)
    try {
      const response = await fetch('https://apis.ccbp.in/movies-app/originals', {
        headers: {Authorization: `Bearer ${token}`},
      })
      if (response.ok) {
        const data = await response.json()
        const movies = data.results.map(m => ({
          id: m.id,
          title: m.title,
          posterPath: m.poster_path,
          backdropPath: m.backdrop_path,
          overview: m.overview,
        }))
        setOriginalsMovies(movies)
        const randomIdx = Math.floor(Math.random() * movies.length)
        setHeroBg(movies[randomIdx])
        setOriginalsStatus(STATUS.SUCCESS)
        setHeroStatus(STATUS.SUCCESS)
      } else {
        setOriginalsStatus(STATUS.FAILURE)
        setHeroStatus(STATUS.FAILURE)
      }
    } catch {
      setOriginalsStatus(STATUS.FAILURE)
      setHeroStatus(STATUS.FAILURE)
    }
  }

  const fetchTrending = async () => {
    setTrendingStatus(STATUS.LOADING)
    try {
      const response = await fetch(
        'https://apis.ccbp.in/movies-app/trending-movies',
        {headers: {Authorization: `Bearer ${token}`}},
      )
      if (response.ok) {
        const data = await response.json()
        setTrendingMovies(
          data.results.map(m => ({
            id: m.id,
            title: m.title,
            posterPath: m.poster_path,
            backdropPath: m.backdrop_path,
            overview: m.overview,
          })),
        )
        setTrendingStatus(STATUS.SUCCESS)
      } else {
        setTrendingStatus(STATUS.FAILURE)
      }
    } catch {
      setTrendingStatus(STATUS.FAILURE)
    }
  }

  const fetchTopRated = async () => {
    setTopRatedStatus(STATUS.LOADING)
    try {
      const response = await fetch(
        'https://apis.ccbp.in/movies-app/top-rated-movies',
        {headers: {Authorization: `Bearer ${token}`}},
      )
      if (response.ok) {
        const data = await response.json()
        setTopRatedMovies(
          data.results.map(m => ({
            id: m.id,
            title: m.title,
            posterPath: m.poster_path,
            backdropPath: m.backdrop_path,
            overview: m.overview,
          })),
        )
        setTopRatedStatus(STATUS.SUCCESS)
      } else {
        setTopRatedStatus(STATUS.FAILURE)
      }
    } catch {
      setTopRatedStatus(STATUS.FAILURE)
    }
  }

  useEffect(() => {
    fetchTrending()
    fetchOriginals()
    fetchTopRated()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleMovieClick = id => history.push(`/movies/${id}`)

  const renderHero = () => {
    if (heroStatus === STATUS.LOADING) {
      return (
        <div
          className="home-hero"
          style={{minHeight: '100vh', background: '#181818'}}
        >
          <div className="loader-container" data-testid="loader">
            <BeatLoader color="#D81F26" size={15} />
          </div>
        </div>
      )
    }

    if (heroStatus === STATUS.FAILURE) {
      return (
        <div
          className="home-hero"
          style={{minHeight: '100vh', background: '#181818'}}
        >
          <FailureView onRetry={fetchOriginals} />
        </div>
      )
    }

    if (!heroBg) return null

    return (
      <div className="home-hero">
        <div
          className="hero-bg"
          style={{backgroundImage: `url(${heroBg.backdropPath})`}}
        />
        <div className="hero-gradient" />
        <div className="hero-content">
          <h1 className="hero-title">{heroBg.title}</h1>
          <p className="hero-overview">{heroBg.overview}</p>
          <button
            type="button"
            className="play-btn"
            onClick={() => handleMovieClick(heroBg.id)}
          >
            ▶ Play
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="home-page">
      <Header />
      {renderHero()}

      <section className="movies-section">
        <h2 className="section-title">Trending Now</h2>
        <ReactSlickSlider
          movies={trendingMovies}
          status={trendingStatus}
          onRetry={fetchTrending}
          onMovieClick={handleMovieClick}
        />
      </section>

      <section className="movies-section">
        <h2 className="section-title">Top Rated</h2>
        <ReactSlickSlider
          movies={topRatedMovies}
          status={topRatedStatus}
          onRetry={fetchTopRated}
          onMovieClick={handleMovieClick}
        />
      </section>

      <section className="movies-section">
        <h2 className="section-title">Originals</h2>
        <ReactSlickSlider
          movies={originalsMovies}
          status={originalsStatus}
          onRetry={fetchOriginals}
          onMovieClick={handleMovieClick}
        />
      </section>

      <Footer />
    </div>
  )
}

export default Home
