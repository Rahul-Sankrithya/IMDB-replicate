import { Link } from "react-router-dom";
const MovieCard = ({ movie, addtowatchList, watchlist }) => {
  const movieAdded = watchlist.find(
    (watchlistmovie) => watchlistmovie.id == movie.id
  );
  const addWatchList = (e) => {
    const movieId = e.target.dataset.id;
    if (movieAdded) {
      const deleteMovie = watchlist.filter((movie) => movie.id != movieId);
      addtowatchList(deleteMovie);
    } else {
      addtowatchList((prevstate) => {
        const Favourite = [...prevstate, movie];
        localStorage.setItem("favourites", JSON.stringify(Favourite));
        return Favourite;
      });
    }
  };
  return (
    <div className="Movie-card">
      <img src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} />
      <Link to={`/movieDetail/${movie.id}`} className="movietitle">
        {movie.title}
      </Link>
      <button className="watchList" data-id={movie.id} onClick={addWatchList}>
        {movieAdded ? "Remove from watchlist" : "Add to Watchlist"}
      </button>
    </div>
  );
};
export default MovieCard;
