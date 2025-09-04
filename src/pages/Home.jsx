// src/pages/Home.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import MovieCard from '../components/MovieCard';
import Movies from '../data/MovieData.js'

function Home() {
  const [movies, setMovies] = useState(Movies);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredMovies, setFilteredMovies] = useState([]);


    // useEffect(() => {
  //   const fetchTopMovies = async () => {
  //     const options = {
  //       method: 'GET',
  //       url: `${import.meta.env.VITE_API_URL}/top250-movies`,
  //       headers: {
  //         'x-rapidapi-key': import.meta.env.VITE_RAPIDAPI_KEY,
  //         'x-rapidapi-host': import.meta.env.VITE_RAPIDAPI_HOST,
  //       },
  //     };

  //     try {
  //       const response = await axios.request(options);
  //       const data = response.data || [];
  //       setMovies(data);
  //       setFilteredMovies(data);
  //     } catch (error) {
  //       console.error(error);
  //     }
  //   };

  //   fetchTopMovies();
  // }, []);

  useEffect(() => {
    setMovies(Movies);
    setFilteredMovies(Movies);
  }, []);


  useEffect(() => {
    const filtered = movies.filter((movie) =>
      movie.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredMovies(filtered);
  }, [searchQuery, movies]);

  return (
    <div className="home-page">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search movies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="movie-grid">
        {filteredMovies.length === 0 ? (
          <p>No movies found.</p>
        ) : (
          filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))
        )}
      </div>
    </div>
  );
}

export default Home;
