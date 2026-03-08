import React, { useState } from "react";
import { SearchBarContainer, SearchBarInput } from "./SearchBar.styles.ts";
import { AddButton } from "./Song.styles.ts";

const SearchBar = ({ setSearchQuery }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(inputValue);
  };

  return (
    <SearchBarContainer>
      <form onSubmit={handleSearch}>
        <SearchBarInput
          type="text"
          placeholder="Buscar un artista..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <AddButton type="submit">Buscar</AddButton>
      </form>
    </SearchBarContainer>
  );
};

export default SearchBar;
