import React from 'react';
import './MovieCard.css';

/*
Este componente mostrará
la información de una película.
*/

function MovieCard(props) {

  const { movie } = props;

  return (

    <div
      className="movie-card"
      onClick={() => props.onSelectMovie(movie.imdbID)}
    >

      <img
        src={movie.Poster}
        alt={movie.Title}
      />

      <h3>{movie.Title}</h3>

      <p>{movie.Year}</p>

    </div>

  );
}

export default MovieCard;