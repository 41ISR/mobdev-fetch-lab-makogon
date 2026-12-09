import { useParams } from 'react-router-dom';
import MovieDetails from '../../components/MovieDetails/MovieDetails';
import './MovieDetailsPage.css';
import { useEffect, useState } from 'react';
import HomePage from '../HomePage/HomePage';
import Loader from '../../components/Loader/Loader';

function MovieDetailsPage() {
  const {imdbID} = useParams()
  const [movie, setMovie] = useState(undefined)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true)
        const apikey = import.meta.env.VITE_OMDB_API_KEY
        const res = await fetch(`https://www.omdbapi.com/?apikey=${apikey}&i=${imdbID}`)
        const data = await res.json()

        if (data.Response === 'False') {
          setError(data.Error)
        } else {
          setMovie(data)
        }
      } catch (error) {
        console.log(error);
        
        setError('Не удалось связаться с сервером')
      } finally {
        setIsLoading(false)
      }
    }
    load()
  }, [imdbID])

  if (isLoading) return <Loader />
  if (!isLoading && error) return <p>{error}</p>
  if (movie)

    return (
      <main className="movie-details-page">
        <div className="container">
          <MovieDetails movie={movie} />
        </div>
      </main>
    )
}

export default MovieDetailsPage;
