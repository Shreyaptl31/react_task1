import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../App.css";

function Movie() {
    const [movies, setMovies] = useState([]);
    const [favorites, setFavorites] = useState([]);

    const { register, handleSubmit } = useForm();

    useEffect(() => {
        const favs = JSON.parse(localStorage.getItem("favorites")) || [];
        setFavorites(favs);
    }, []);

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    const searchMovies = async (data) => {
        const query = data.query;
        if (!query) return;

        const res = await fetch(
            `https://www.omdbapi.com/?s=${query}&apikey=b626dd4b`
        );
        const result = await res.json();

        if (result.Search) setMovies(result.Search);
        else setMovies([]);
    };

    const addToFavorites = (movie) => {
        if (!favorites.find((fav) => fav.imdbID === movie.imdbID)) {
            setFavorites([...favorites, movie]);
        }
    };

    const removeFromFavorites = (id) => {
        setFavorites(favorites.filter((movie) => movie.imdbID !== id));
    };

    return (
        <div className="container py-4">
            <nav className="navbar navbar-dark bg-dark mb-4 rounded">
                <div className="container-fluid">
                    <span className="navbar-brand mb-0 h1">🎬 Movie Search App</span>
                </div>
            </nav>

            {/* Dropdown Search Bar */}
            <form onSubmit={handleSubmit(searchMovies)} className="input-group mb-4">
                <select className="form-select" {...register("query", { required: true })}>
                    <option value="">Select a movie...</option>
                    <option value="batman">Batman</option>
                    <option value="superman">Superman</option>
                    <option value="spiderman">Spiderman</option>
                    <option value="avatar">Avatar</option>
                    <option value="titanic">Titanic</option>
                    <option value="harry potter">Harry Potter</option>
                </select>
                <button type="submit" className="btn btn-primary">Search</button>
            </form>

            {/* Results */}
            <h2 className="text-primary mb-3">Search Results</h2>
            <div className="row g-4">
                {movies.length > 0 ? (
                    movies.map((movie) => (
                        <div className="col-md-3" key={movie.imdbID}>
                            <div className="card h-100 shadow-sm">
                                <img
                                    src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200"}
                                    className="card-img-top"
                                    alt={movie.Title}
                                />
                                <div className="card-body text-center">
                                    <h5 className="card-title">{movie.Title}</h5>
                                    <p className="card-text text-muted">{movie.Year}</p>
                                    <button
                                        className="btn btn-outline-danger w-100"
                                        onClick={() => addToFavorites(movie)}
                                    >
                                        ❤️ Add to Favorites
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-muted">No movies found.</p>
                )}
            </div>

            {/* Favorites */}
            <h2 className="text-warning mt-5 mb-3">⭐ Favorite Movies</h2>
            <div className="row g-4">
                {favorites.length > 0 ? (
                    favorites.map((movie) => (
                        <div className="col-md-3" key={movie.imdbID}>
                            <div className="card h-100 border-warning shadow-sm">
                                <img
                                    src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200"}
                                    className="card-img-top"
                                    alt={movie.Title}
                                />
                                <div className="card-body text-center">
                                    <h5 className="card-title">{movie.Title}</h5>
                                    <p className="card-text text-muted">{movie.Year}</p>
                                    <button
                                        className="btn btn-outline-dark w-100"
                                        onClick={() => removeFromFavorites(movie.imdbID)}
                                    >
                                        ❌ Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-muted">No favorite movies added.</p>
                )}
            </div>
        </div>
    );
}

export default Movie;
