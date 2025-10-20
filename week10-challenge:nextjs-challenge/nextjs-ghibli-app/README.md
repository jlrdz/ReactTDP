# Next.js Ghibli App

This project is a simple two-page application built with Next.js that fetches and displays movie data from the Studio Ghibli API. It features a main layout component, navigation, and dynamic routing to show individual movie details.

## Project Structure

```
nextjs-ghibli-app
├── src
│   ├── app
│   │   ├── layout.tsx          # Main layout component
│   │   ├── page.tsx            # Home page
│   │   ├── movies
│   │   │   ├── page.tsx        # Movies list page
│   │   │   └── [id]
│   │   │       └── page.tsx    # Individual movie details page
│   │   └── globals.css          # Global styles
│   ├── components
│   │   ├── Navigation.tsx       # Navigation component
│   │   └── MovieCard.tsx        # Movie card component
│   └── types
│       └── movie.ts             # TypeScript interface for movie data
├── public                        # Public assets
├── package.json                 # npm configuration
├── next.config.js               # Next.js configuration
├── tsconfig.json                # TypeScript configuration
└── README.md                    # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd nextjs-ghibli-app
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the development server:**
   ```
   npm run dev
   ```

4. **Open your browser and navigate to:**
   ```
   http://localhost:3000
   ```

## Usage

- The home page displays a welcome message and a link to the movies page.
- The movies page fetches a list of movies from the Studio Ghibli API and displays them using the MovieCard component.
- Clicking on a movie card navigates to a dynamic route that shows detailed information about the selected movie.

## API Reference

This application uses the Studio Ghibli API to fetch movie data. For more information about the API, visit [Studio Ghibli API Documentation](https://ghibliapi.herokuapp.com/).

## License

This project is licensed under the MIT License.