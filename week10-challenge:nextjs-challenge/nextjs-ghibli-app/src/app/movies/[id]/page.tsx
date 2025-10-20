import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

const MovieDetail = () => {
    const router = useRouter();
    const { id } = router.query;
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            const fetchMovie = async () => {
                const response = await fetch(`https://ghibliapi.herokuapp.com/films/${id}`);
                const data = await response.json();
                setMovie(data);
                setLoading(false);
            };
            fetchMovie();
        }
    }, [id]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!movie) {
        return <div>Movie not found</div>;
    }

    return (
        <div>
            <h1>{movie.title}</h1>
            <img src={movie.image} alt={movie.title} />
            <p>{movie.description}</p>
        </div>
    );
};

export default MovieDetail;