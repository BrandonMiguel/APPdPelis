import React, { Component } from 'react';

import Header from './components/Header/Header';
import SearchBar from './components/SearchBar/SearchBar';
import MovieList from './components/MovieList/MovieList';
import Ratings from './components/Ratings/Ratings';

import './App.css';

class App extends Component {

  constructor(props) {
    super(props);

    this.state = {
      searchText: '',
      movies: [],
      ratings: null
    };
  }

  handleInputChange = (event) => {
    this.setState({
      searchText: event.target.value
    });
  };

  searchMovies = async () => {

    if (!this.state.searchText.trim()) {
      alert('Escribe una película');
      return;
    }

    this.setState({
      ratings: null
    });

    try {

      const apiKey = process.env.REACT_APP_API_KEY;

      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${apiKey}&s=${this.state.searchText}`
      );

      const data = await response.json();

      this.setState({
        movies: data.Search || []
      });

    } catch (error) {
      console.error(error);
    }
  };

 getMovieRatings = async (movieId) => {

  console.log("ID recibido:", movieId);

  try {

    const apiKey = process.env.REACT_APP_API_KEY;

    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${apiKey}&i=${movieId}`
    );

    const data = await response.json();

    console.log("Título:", data.Title);
    console.log("IMDb ID:", data.imdbID);
    console.log("Plot:", data.Plot);

    this.setState({
      ratings: data
    });

  } catch (error) {
    console.error(error);
  }
};

  render() {
    console.log("API:", process.env.REACT_APP_API_KEY);

    return (
      <div className="app">

        <Header />

        <SearchBar
          searchText={this.state.searchText}
          onInputChange={this.handleInputChange}
          onSearch={this.searchMovies}
        />

        <MovieList
          movies={this.state.movies}
          onSelectMovie={this.getMovieRatings}
        />

        <Ratings
          ratings={this.state.ratings}
        />

      </div>
    );
  }
}

export default App;