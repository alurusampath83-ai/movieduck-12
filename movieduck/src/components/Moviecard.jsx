function MovieCard({ movie, isWatchlisted, toggleWatchList }) {
  if (!movie) return null;

  const handleImage = (e) => {
    e.target.src = "image/default.jpg";
  };

  const ratingClass = (rating) => {
    if (rating > 8) return "rating-good";
    if (rating > 5) return "rating-ok";
    return "rating-bad";
  };

  return (
    <div className="movie-card">
      <img src={`images/${movie.image}`} alt={movie.title} onError={handleImage} />
      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.title}</h3>
        <p className={`movie-card-rating ${ratingClass(movie.rating)}`}>
          {movie.rating}
        </p>
        <span className="movie-card-genre">{movie.genre}</span>
      </div>
      <label className="switch">
        <input
          type="checkbox"
          checked={isWatchlisted}
          onChange={() => toggleWatchList(movie.id)}
        />
        <span className="slider">
          <span className="slider-label">
            
            {isWatchlisted ? "In Watchlist" : "Add to Watchlist"}
          </span>
        </span>
      </label>
    </div>
  );
}

export default MovieCard;