import Slider from 'react-slick'
import {ClipLoader} from 'react-spinners'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import FailureView from '../FailureView'

const ReactSlickSlider = ({movies, status, onRetry, onMovieClick}) => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {slidesToShow: 3},
      },
      {
        breakpoint: 768,
        settings: {slidesToShow: 2},
      },
      {
        breakpoint: 480,
        settings: {slidesToShow: 2},
      },
    ],
  }

  if (status === 'loading') {
    return (
      <div className="loader-container" data-testid="loader">
        <ClipLoader color="#D81F26" size={50} />
      </div>
    )
  }

  if (status === 'failure') {
    return <FailureView onRetry={onRetry} />
  }

  return (
    <Slider {...settings}>
      {movies.map(movie => (
        <div key={movie.id} className="movie-card">
          <img
            src={movie.posterPath}
            alt={movie.title}
            className="movie-card-img"
            onClick={() => onMovieClick(movie.id)}
          />
        </div>
      ))}
    </Slider>
  )
}

export default ReactSlickSlider
