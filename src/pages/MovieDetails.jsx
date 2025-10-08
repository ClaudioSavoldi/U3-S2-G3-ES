import { useEffect, useState } from "react";
import { useParams } from "react-router";

const MovieDetails = () => {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);

  const fetchMovieDetails = async () => {
    try {
      const response = await fetch(`http://www.omdbapi.com/?apikey=59d5f0ad&i=${movieId}`);
      if (response.ok) {
        const movieSelected = await response.json();
        console.log(movieSelected);

        setMovie(movieSelected);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchMovieDetails();
  }, [movieId]);

  if (!movie) return <div className="container mt-5">Caricamento...</div>;
  return (
    <div className="container mt-5 text-white">
      <h1>{movie.Title}</h1>
      <img src={movie.Poster} alt={movie.Title} className="img-fluid mb-3" style={{ maxWidth: "300px" }} />
      <p className="fw-semibold">
        Anno: <span className="fw-normal"> {movie.Year}</span>
      </p>
      <p className="fw-semibold">
        Genere: <span className="fw-normal"> {movie.Genre}</span>
      </p>
      <p className="fw-semibold">
        Trama: <span className="fw-normal"> {movie.Plot}</span>
      </p>
      <p className="fw-semibold">
        Actors: <span className="fw-normal"> {movie.Actors}</span>
      </p>
    </div>
  );
};
export default MovieDetails;
//  http://www.omdbapi.com/?i=tt3896198&apikey=59d5f0ad
