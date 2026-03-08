import React from "react";
import Song from "./Song";
import { useSelector, useDispatch } from "react-redux";
import { removeSong } from "../redux/slices/librarySlice";
import { LibraryContainer } from "./Library.styles.ts";

const Library = () => {
  const songs = useSelector((state) => state.library);
  const dispatch = useDispatch();

  const handleRemove = (id) => {
    dispatch(removeSong(id));
  };

  return (
    <LibraryContainer>
      <h2>Library</h2>
      {songs.length === 0 ? (
        <p>Tu biblioteca está vacía.</p>
      ) : (
        songs.map((song) => (
          <Song
            key={song.id}
            {...song}
            isLibrary={true}
            onRemove={() => handleRemove(song.id)}
          />
        ))
      )}
    </LibraryContainer>
  );
};

export default Library;
