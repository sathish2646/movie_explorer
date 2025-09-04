import { useFavorites } from '../context/FavoritesContext';
import MovieCard from '../components/MovieCard';

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="movie-grid">
      {favorites.length === 0 ? (
        <p>No favorite movies yet.</p>
      ) : (
        favorites.map(movie => <MovieCard key={movie.imdbID} movie={movie} />)
      )}
    </div>
  );
}

export default Favorites;
