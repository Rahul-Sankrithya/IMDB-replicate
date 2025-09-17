import Addmovie from "./Addmovie";
import Header from "./Header";
import Moviedetail from "./Moviedetail";
import MovieHead from "./MovieHead";
import MovieList from "./MovieList";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import WatchList from "./WatchList";

const MovieApp = () => {
  return (
    <BrowserRouter>
      <MovieHead />
      <Header />
      <Routes>
        <Route path="/" element={<MovieList />} />
        <Route path="/Moviedetail/:movieId" element={<Moviedetail />} />
        <Route path="/watchList" element={<WatchList />} />
        <Route path="/Addmovie" element={<Addmovie />} />
      </Routes>
    </BrowserRouter>
  );
};

export default MovieApp;
