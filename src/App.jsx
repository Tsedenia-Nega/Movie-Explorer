import React from "react";
import "./App.css";
import { useDebounce } from "react-use";
import Search from "./components/Search";
import { useState, useEffect } from "react";
import Spinner from "./components/Spinner";
import MovieCard from "./components/MovieCard";
import MovieModal from "./components/MovieModal.jsx";
import { getTrendingMovies, updateSearchCount } from "./appwrite.js";
const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const API_OPTION = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

const App = () => {
  // const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [currentHero, setCurrentHero] = useState(0);

  const heroImages = [
    "./heroo.png",
    "./hero.png",
    "./hero4.png",
    "./hero1.png",
  ];

  useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm]);
  const fetchmovies = async (query = "", page = 1) => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(
            query
          )}&page=${page}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc&&page=${page}`;

      const response = await fetch(endpoint, API_OPTION);
      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }
      const data = await response.json();
      if (data.Response === "False") {
        setErrorMessage(data.error | "Failed to fetch movies");
        setMovieList([]);
        return;
      }
      setMovieList(data.results || []);
      setTotalPages(data.total_pages);
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage("Error in fetching movies. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };
  const loadTrendingMovies = async () => {
    try {
      const movies = await getTrendingMovies();
      console.log("Trending movies:", movies); // <-- check this
      setTrendingMovies(movies);
    } catch (error) {
      console.error(`Error fetching trending movies ${error}`);
    }
  };

  useEffect(() => {
    fetchmovies(debouncedSearchTerm, currentPage);
  }, [debouncedSearchTerm, currentPage]);

  useEffect(() => {
    loadTrendingMovies();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages?.length);
    }, 7000); // change every 7 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <main>
      <div className="pattern" />
      <div className="wrapper ">
        <header className="mt-0">
          <img
            src={heroImages[currentHero]}
            alt="hero banner"
            className="transform transition duration-300 hover:scale-105 hover:z-10 hover:shadow-2xl"
          />

          <h1>
            Find <span className="text-gradient">Movies </span>You'll Enjoy
            Without the Hassle
          </h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>
        {trendingMovies?.length > 0 && (
          <section className="trending">
            <h2>Trending Movies</h2>
            <ul>{trendingMovies.map((movie, index))}</ul>
          </section>
        )}

        <section className="all-movies">
          <h2>All Movies</h2>
          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <>
              <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {movieList.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onClick={() => setSelectedMovie(movie)}
                  />
                ))}
              </ul>

              {/* Pagination controls */}
              <div className="flex justify-center items-center gap-6 mt-6">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="px-4 py-1 rounded-md border bg-white text-black hover:bg-gray-200 disabled:opacity-50 transition"
                >
                  Prev
                </button>

                <span>{/* Page {currentPage} of {totalPages} */}</span>

                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="px-4 py-1  rounded-md border bg-white text-black hover:bg-gray-200 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </>
          )}
          {selectedMovie && (
            <MovieModal
              movie={selectedMovie}
              onClose={() => setSelectedMovie(null)}
            />
          )}
        </section>
      </div>
    </main>
  );
};

export default App;
