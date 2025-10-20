import React from 'react';
import Link from 'next/link';

const HomePage = () => {
    return (
        <div>
            <h1>Welcome to the Studio Ghibli Movies App</h1>
            <p>Explore the magical world of Studio Ghibli films.</p>
            <Link href="/movies">Get Started</Link>
            <div className='imageContainer'>
                <img src="/images/totoro.gif" alt="Studio Ghibli Logo" />
            </div>
        </div>
    );
};

export default HomePage;