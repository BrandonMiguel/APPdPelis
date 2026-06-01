import React from 'react';
import MovieCard from '../MovieCard/MovieCard';
import './MovieList.css';

function MovieList(props){

  return(

    <div className="movie-list">

      {props.movies.map((movie)=>(

        <MovieCard
          key={movie.imdbID}
          movie={movie}
          onSelectMovie={props.onSelectMovie}
        />

      ))}

    </div>

  );
}

export default MovieList;