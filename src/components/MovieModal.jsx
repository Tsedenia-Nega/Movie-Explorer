import React from "react";

const MovieModal = ({ movie, onClose, darkMode }) => {
  if (!movie) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4">
      <div
        className={`relative max-w-md w-full rounded-xl shadow-2xl overflow-hidden 
          ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-2xl font-bold bg-white text-black rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-500 hover:text-white transition"
        >
          &times;
        </button>

        {/* Movie Poster */}
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
              : "/no-movie.png"
          }
          loading="lazy"
          alt={movie.title}
          className="w-full h-64 object-cover"
        />

        {/* Movie Details */}
        <div className="p-4 space-y-2">
          <h2 className="text-2xl font-bold">{movie.title}</h2>
          <div className="flex justify-between text-sm">
            <p>
              ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
            </p>
            <p>
              📅 {movie.release_date ? movie.release_date.split("-")[0] : "N/A"}
            </p>
            <p>🌐 {movie.original_language}</p>
          </div>
          <p className="mt-2 text-sm">
            {movie.overview || "No description available."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
