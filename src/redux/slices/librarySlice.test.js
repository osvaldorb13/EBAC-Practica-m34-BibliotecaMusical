import libraryReducer, { addSong, removeSong } from "./librarySlice";

describe("librarySlice", () => {
  const initialState = [];

  it("should return the initial state", () => {
    expect(libraryReducer(undefined, { type: undefined })).toEqual(
      initialState,
    );
  });

  it("should handle addSong", () => {
    const song = { id: 1, title: "Song 1", artist: "Artist 1" };
    const nextState = libraryReducer(initialState, addSong(song));
    expect(nextState).toHaveLength(1);
    expect(nextState[0]).toEqual(song);
  });

  it("should not add duplicate songs", () => {
    const song = { id: 1, title: "Song 1", artist: "Artist 1" };
    const stateWithSong = [song];
    const nextState = libraryReducer(stateWithSong, addSong(song));
    expect(nextState).toHaveLength(1);
  });

  it("should handle removeSong", () => {
    const song1 = { id: 1, title: "Song 1" };
    const song2 = { id: 2, title: "Song 2" };
    const stateWithSongs = [song1, song2];
    const nextState = libraryReducer(stateWithSongs, removeSong(1));
    expect(nextState).toHaveLength(1);
    expect(nextState[0].id).toBe(2);
  });
});
