import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { getPopularMovies, getSearchMovies } from "../services/api";
import "../css/Home.css";

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const LoadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            } catch (error) {
                console.log(error);
                setError("Failed to load movies");
            }
            finally {
                setLoading(false);
            }
        }
        LoadPopularMovies();
    }, [])

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;
        if (loading) return;

        setLoading(true);
        try {
            const searchResults = await getSearchMovies(searchQuery);
            setMovies(searchResults);
            setError(null);
        } catch (error) {
            console.log(error);
            setError("Failed to search movies");
        } finally {
            setLoading(false);
        }
    }


    return (
        <div className="home">
            <form className="search-form" onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="Search for movies.."
                    className="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="search-btn">Search</button>
            </form>

            {error && <div className="error">{error}</div>}

            {loading ? <div className="loading">Loading...</div> : (
                <div className="movies-grid">
                    {movies.map(movie => (<MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>
            )}

        </div>
    )
}

export default Home;
