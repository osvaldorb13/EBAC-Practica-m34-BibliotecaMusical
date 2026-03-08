import Header from "./components/Header";
import Home from "./components/Home";
import SongDetails from "./components/SongDetails";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import { useSelector, useDispatch } from "react-redux";
import { addSong } from "./redux/slices/librarySlice";
import { fetchSongs } from "./redux/slices/searchSlice";

import { GlobalStyle } from "./theme/GlobalStyles";

function App() {
  const dispatch = useDispatch();
  const {
    results: songs,
    loading,
    error,
  } = useSelector((state) => state.search);
  const library = useSelector((state) => state.library);

  const addToLibrary = (song) => {
    dispatch(addSong(song));
  };

  const setSearchQuery = (query) => {
    dispatch(fetchSongs(query));
  };

  return (
    <div className="App">
      <GlobalStyle />
      <Header appTitle="Biblioteca Musical" />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              setSearchQuery={setSearchQuery}
              filteredSongs={songs}
              addToLibrary={addToLibrary}
              library={library}
              loading={loading}
              error={error}
              handleRetry={() => {}}
            />
          }
        />
        <Route path="/song/:id" element={<SongDetails />} />
      </Routes>
    </div>
  );
}

export default App;
