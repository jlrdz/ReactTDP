import React from 'react';
import Navigation from '../components/Navigation';
import './globals.css';

export const metadata = {
    title: 'Studio Ghibli Movies',
    description: 'Browse Studio Ghibli movies',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>
                <Navigation />
                <main>{children}</main>
            </body>
        </html>
    );
}