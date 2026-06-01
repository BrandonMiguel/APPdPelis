import React from 'react';
import './SearchBar.css';

function SearchBar(props){

  return(

    <div className="search-container">

      <input
        className="search-input"
        type="text"
        placeholder="Buscar película..."
        value={props.searchText}
        onChange={props.onInputChange}
      />

      <button
        className="search-button"
        onClick={props.onSearch}
      >
        Buscar
      </button>

    </div>

  );
}

export default SearchBar;