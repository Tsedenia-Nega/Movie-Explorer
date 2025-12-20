import React from 'react'

const MovieCard = ({ movie, onClick }) => {
    const {
      title,
      vote_average,
      poster_path,
      release_date,
      original_language,
    } = movie;
  return (
    <div
      className="movie-card relative group cursor-pointer transform transition duration-300 hover:scale-110 hover:z-10 hover:shadow-2xl  "
      onClick={onClick}
    >
      <img
        src={
          poster_path
            ? `https://image.tmdb.org/t/p/w500/${poster_path}`
            : "/no-movie.png"
        }
        loading="lazy"
        alt={title}
        className="w-full h-auto object-cover rounded-md"
      />

      {/* Hover info overlay */}
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition p-3 rounded-md text-white">
        <h3 className="text-lg font-bold">{title}</h3>
        <div className="flex justify-between text-sm mt-1">
          <p>⭐ {vote_average ? vote_average.toFixed(1) : "N/A"}</p>
          <p className="lang">{original_language}</p>
          <p>📅 {release_date ? release_date.split("-")[0] : "N/A"}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard
