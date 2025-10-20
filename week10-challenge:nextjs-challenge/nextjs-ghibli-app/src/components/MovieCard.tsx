"use client"

import React from 'react';

interface MovieCardProps {
    title: string;
    image: string;
    description: string;
}

const MovieCard: React.FC<MovieCardProps> = ({ title, image, description }) => {
    return (
        <div className="movie-card">
            <img src={image} alt={title} />
            <div>
                <h2>{title}</h2>
                <p>{description}</p>
            </div>
        </div>
    );
};

export default MovieCard;