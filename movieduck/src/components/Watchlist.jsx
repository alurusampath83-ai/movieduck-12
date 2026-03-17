import MovieCard from "./MovieCard";

function Wishlist({ movies, watchlist, toggleWatchList}) {
  return (
    <>
      <h1 className="title">Your Wishlist</h1>
      <div className="watchlist">
        {watchlist.length === 0 ? (
         <p style={{ fontSize: "50px" }}><b>your watchlist is empty</b></p>
        ) : (
          watchlist.map((id) => {
            const movie = movies.find((movie) => movie.id === id);
            if (!movie) return null;
            return (
              <MovieCard
                key={id}
                movie={movie}
                toggleWatchList={toggleWatchList}
                isWishlisted={true}
              />
            );
          })
        )}
      </div>
    </>
  );
}

export default Wishlist;







    
