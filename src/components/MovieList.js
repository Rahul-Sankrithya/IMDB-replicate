import { useEffect, useMemo, useState } from "react";
import MovieCard from "./MovieCard";
import Pagination from "./Pagination";

const MovieList = () => {
  const [movies, setmovies] = useState([]);
  const [watchList, setWatchList] = useState(()=>{
    const favouriteData = localStorage.getItem("favourites") || "[]";
    return (JSON.parse(favouriteData));
  });
  const fetchMovies = (pageNo) => {
    fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=7d0034bd2fde4d3663278299c44bfb86&page=${pageNo}`
    )
      .then((res) => res.json())
      .then((data) => setmovies(data.results) || []);
  };
  const popularMovies = useMemo(
    () =>
      movies.filter((movie) => {
        return movie.popularity > 500;
      }).length,
    [movies]
  );

  useEffect(() => {
    fetchMovies(1);
  }, []);

  return (
    <div>
      <div className="totalwatchlistcount">
        Total Watchlist: {watchList.length}
        <br></br>
        Popular movies (500): {popularMovies}
      </div>

      <div className="Movie-List">
        {movies.map((movie) => (
          <MovieCard
            movie={movie}
            addtowatchList={setWatchList}
            watchlist={watchList}
          />
        ))}
        <Pagination onPageChange={fetchMovies} />
      </div>
    </div>
  );
};
export default MovieList;
