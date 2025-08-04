// Write your code here
import MoviesSlider from '../MoviesSlider'
import './index.css'

const PrimeVideo = props => {
  const {moviesList} = props

  const comedyMoviesList = moviesList.filter(
    eachData => eachData.categoryId === 'COMEDY',
  )

  const actionMoviesList = moviesList.filter(
    eachData => eachData.categoryId === 'ACTION',
  )
  return (
    <div className="primeVideo-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/prime-video-img.png"
        alt="prime video"
        className="prime-image"
      />
      <div className="movie-slider-container">
        <h1 className="movie-heading">Action Movies</h1>
        <MoviesSlider movieData={actionMoviesList} />
        <h1 className="movie-heading">Comedy Movies</h1>
        <MoviesSlider movieData={comedyMoviesList} />
      </div>
    </div>
  )
}

export default PrimeVideo
