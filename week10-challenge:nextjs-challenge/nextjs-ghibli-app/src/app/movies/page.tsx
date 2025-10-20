"use client"

import { useEffect, useState } from 'react';
import MovieCard from '@/../components/MovieCard';

const MoviesPage = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                setLoading(true);
                // Updated API endpoint that works with CORS
                const response = await fetch('https://ghibliapi.vercel.app/films');

                if (!response.ok) {
                    throw new Error('Failed to fetch movies');
                }

                const data = await response.json();
                setMovies(data);
                console.log(data);
            } catch (err) {
                setError(err.message);
                console.error('Error fetching movies:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    if (loading) return <div>Loading movies...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <h1>Studio Ghibli Movies</h1>
            <div className="movie-list">
                {movies.map(movie => (
                    <MovieCard key={movie.id} image={movie.image} title={movie.title} description={movie.description} />
                ))}
            </div>
        </div>
    );
};

export default MoviesPage;