// src/components/MovieCard.jsx
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

function MovieCard({ movie }) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFav = favorites.some((m) => m.id === movie.id);

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.id}`}>
        <img
          src={movie.img}
          alt=""
        />
        <h3>{movie.title}</h3>
      </Link>
      <button onClick={() => toggleFavorite(movie)}>
        {isFav ? 'Unfavorite' : 'Favorite'}
      </button>
    </div>
  );
}

export default MovieCard;
