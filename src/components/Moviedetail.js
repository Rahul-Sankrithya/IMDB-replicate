import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Moviedetail = () => {
  const [movieDetail, setmovieDetail] = useState([]);
  const params = useParams();
  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${params.movieId}?api_key=7d0034bd2fde4d3663278299c44bfb86`
    )
      .then((res) => res.json())
      .then((data) => setmovieDetail(data));
  }, []);
  return (
    <div className="moviedetail">
      <h1>Movie Details</h1>
      <h2>Title: {movieDetail.original_title}</h2>
      <h4>Tagline: {movieDetail.tagline}</h4>
      <img
        src={`https://image.tmdb.org/t/p/w500/${movieDetail.backdrop_path}`}
      />
      <p>{movieDetail.overview}</p>
    </div>
  );
};
export default Moviedetail;
