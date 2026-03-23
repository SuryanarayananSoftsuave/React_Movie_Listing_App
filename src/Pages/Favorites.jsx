import "../css/Favorites.css";
import MovieCard from "../components/MovieCard";
import { useMovieContext } from "../contexts/MovieContext";

function Favorites() {
    const context = useMovieContext();
    const favorites = context?.favorites || [];

    if (favorites.length === 0) {
        return (
            <div className="favorites-empty">
                <h1>No Favorites Yet</h1>
                <p>Add movies to your favorites to see them here</p>
            </div>
        );
    }

    return (
        <div className="favorites">
            <h1>Favorites</h1>
            <div className="movies-grid">
                {favorites.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
}

export default Favorites;