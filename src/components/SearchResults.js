import React from "react";
import Song from "./Song";
import { SearchResultsContainer } from "./SearchResults.styles.ts";

const SearchResults = ({ songs, addToLibrary }) => {
  return (
    <SearchResultsContainer>
      <h2>Search Results</h2>
      {songs.map((song) => (
        <Song key={song.id} {...song} onAdd={() => addToLibrary(song)} />
      ))}
    </SearchResultsContainer>
  );
};

export default SearchResults;
