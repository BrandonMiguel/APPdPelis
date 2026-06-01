import React from 'react';
import './Ratings.css';

function Ratings({ ratings }) {

  if (!ratings) {
    return null;
  }

  const imdb =
    ratings.Ratings?.find(
      item => item.Source === "Internet Movie Database"
    );

  const rotten =
    ratings.Ratings?.find(
      item => item.Source === "Rotten Tomatoes"
    );

  const metacritic =
    ratings.Ratings?.find(
      item => item.Source === "Metacritic"
    );

  return (

    <div className="ratings">

      <img
        className="ratings-poster"
        src={ratings.Poster}
        alt={ratings.Title}
      />

      <div className="ratings-info">

        <h2>{ratings.Title}</h2>

        <p>
          <strong>Año:</strong> {ratings.Year}
        </p>

        <p>
          <strong>Género:</strong> {ratings.Genre}
        </p>

        <p>
          <strong>Director:</strong> {ratings.Director}
        </p>

        <p>
          <strong>Duración:</strong> {ratings.Runtime}
        </p>

        <p>
          <strong>Sinopsis:</strong> {ratings.Plot}
        </p>

        <p>
  <strong>IMDb ID:</strong> {ratings.imdbID}
</p>

        <div className="rating-boxes">

          <div className="rating-box">
            <h3>IMDb</h3>
            <span>
              {imdb ? imdb.Value : "N/A"}
            </span>
          </div>

          <div className="rating-box">
            <h3>Rotten Tomatoes</h3>
            <span>
              {rotten ? rotten.Value : "N/A"}
            </span>
          </div>

          <div className="rating-box">
            <h3>Metacritic</h3>
            <span>
              {metacritic ? metacritic.Value : "N/A"}
            </span>
          </div>

        </div>

      </div>

    </div>

  );
}

export default Ratings;