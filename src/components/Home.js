import React from "react";
import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";
import Library from "./Library";

const Home = ({
  setSearchQuery,
  filteredSongs,
  addToLibrary,
  loading,
  error,
  handleRetry,
}) => {
  return (
    <div>
      <SearchBar setSearchQuery={setSearchQuery} />
      {loading && <div className="loading-message">Cargando...</div>}
      {error && (
        <div className="error-message">
          <p>Hubo un problema al cargar los datos. Intenta nuevamente.</p>
          <button onClick={handleRetry}>Reintentar</button>
        </div>
      )}
      {!loading && !error && (
        <SearchResults songs={filteredSongs} addToLibrary={addToLibrary} />
      )}
      <Library />
    </div>
  );
};

export default Home;
