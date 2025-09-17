import { useEffect, useState } from "react";

let genreids = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

const WatchList = () => {
  const [watchListMovieAdded, setwatchListMovieAdded] = useState([]);
  const [filteredFavourites, setfilteredFavourites] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenreId, setselectedGenreId] = useState("");
  useEffect(() => {
    const favouriteData = JSON.parse(
      localStorage.getItem("favourites") || "[]"
    );
    const genresData = favouriteData.map((data) => data.genre_ids[0]);
    setGenres(Array.from(new Set(genresData)));
    setwatchListMovieAdded(favouriteData);
  }, []);

  const handleGenreSelection = (e) => {
    setselectedGenreId(e.target.dataset.id);
  };

  useEffect(() => {
    setfilteredFavourites(() => {
      return watchListMovieAdded.filter(
        (movie) => !selectedGenreId || movie.genre_ids[0] == selectedGenreId
      );
    });
  }, [selectedGenreId, watchListMovieAdded]);

  const handleOnMovieChange = (e) => {
    const text = e.target.value;
    setfilteredFavourites(() => {
      return watchListMovieAdded.filter((movie) =>
        movie.title.toLowerCase().includes(text.toLowerCase())
      );
    });
  };

  const handlesorting = (e) => {
    const sortingtype = e.target.dataset.type;
    setfilteredFavourites(() => {
      if (!sortingtype) {
        return watchListMovieAdded;
      }
      return [...watchListMovieAdded].sort((a, b) => {
        return sortingtype === "ASC"
          ? a.popularity - b.popularity
          : b.popularity - a.popularity;
      });
    });
  };

  const handleMovieDeletion = (movieId) => (e) => {
    setwatchListMovieAdded((prevFav) => {
      const movieidx = prevFav.findIndex((fav) => fav.id == movieId);
      const finalFav = [...prevFav];
      finalFav.splice(movieidx, 1);
      localStorage.setItem("favourites", JSON.stringify(finalFav));
      return finalFav;
    });
  };

  return (
    <div>
      <h1>Favourites</h1>
      <div className="watchList-wrapper">
        <div className="watchList-Left">
          <div className="genre-wrapper">
            <div
              className={`genre ${selectedGenreId === "" ? "selected" : ""}`}
              data-id=""
              onClick={handleGenreSelection}
            >
              All genre
            </div>
            {genres.map((genreId) => (
              <div
                className={`genre ${
                  selectedGenreId == genreId ? "selected" : ""
                }`}
                data-id={genreId}
                onClick={handleGenreSelection}
              >
                {genreids[genreId]}
              </div>
            ))}
          </div>
        </div>
        <div className="watchList-Right">
          <input
            type="text"
            placeholder="Search Movie..."
            onChange={handleOnMovieChange}
          />
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Genre</th>
                <th>
                  <span onClick={handlesorting} data-type="">
                    Popularity
                  </span>
                  <span onClick={handlesorting} data-type="ASC">
                    ^
                  </span>
                  <span onClick={handlesorting} data-type="DESC">
                    v
                  </span>
                </th>
                <th>Rating</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFavourites.map((watchListMovie) => (
                <tr>
                  <td>
                    <img
                      src={`https://image.tmdb.org/t/p/w500/${watchListMovie.poster_path}`}
                      style={{ width: "80px" }}
                      alt="Missing Image"
                    />
                  </td>
                  <td>{watchListMovie.title}</td>
                  <td>{genreids[watchListMovie.genre_ids[0]]}</td>
                  <td>{watchListMovie.popularity}</td>
                  <td>{watchListMovie.vote_average}</td>
                  <td>
                    <button
                      className="deletemoviewatchList"
                      onClick={handleMovieDeletion(watchListMovie.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default WatchList;
