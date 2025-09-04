import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Movies from '../data/MovieData.js'

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);


  
  console.log(id);

  useEffect(() => {

    const selectedMovies = Movies.find((mo) => mo.id == id)

    // console.log(selectedMovies);
    
    
    setTimeout(() => {
      setMovie(selectedMovies)
      setLoading(false)
    }, 500);

  }, [id])

  

  // useEffect(() => {
  //   const fetchMovie = async () => {
  //     setLoading(true);
  //     setError(null);

  //     const options = {
  //       method: 'GET',
  //       url: `${import.meta.env.VITE_API_URL}/${id}`,
  //       headers: {
  //         'x-rapidapi-key': import.meta.env.VITE_RAPIDAPI_KEY,
  //         'x-rapidapi-host': import.meta.env.VITE_RAPIDAPI_HOST,
  //       },
  //     };

  //     try {
  //       const response = await axios.request(options);
  //       setMovie(response.data);
  //     } catch (err) {
  //       setError('Failed to fetch movie details.');
  //       console.error(err.response ? err.response.data : err.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchMovie();
  // }, [id]);

  if (loading) return <div>Loading movie details...</div>;

  if (!movie) return <div>No movie data found.</div>;

  return (
    <div className="movie-detail">
      <h2>{movie.title}</h2>
      <img
        src={movie.img}
        alt=""
      />
      <p><strong>Director : </strong> {movie.director}</p>
      <p><strong>ReleaseYear : </strong> {movie.year}</p>
      {/* <p><strong>AverageRating : </strong> {movie.averageRating}</p>
      <p><strong>Genres : </strong> {movie.genres}</p>
      <p><strong>Budget : </strong> {movie.budget}</p>
      <p><strong>RuntimeMinutes : </strong> {movie.runtimeMinutes}</p>
      <p><strong>GrossWorldwide : </strong> {movie.grossWorldwide}</p> */}
    </div>
  );
}

export default MovieDetail;
