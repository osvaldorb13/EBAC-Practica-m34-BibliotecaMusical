import searchReducer, { fetchSongs, resetResults } from "./searchSlice";

// Mock fetch global
global.fetch = jest.fn();

describe("searchSlice", () => {
  const initialState = {
    results: [],
    loading: false,
    error: null,
  };

  beforeEach(() => {
    fetch.mockClear();
  });

  it("should return the initial state", () => {
    expect(searchReducer(undefined, { type: undefined })).toEqual(initialState);
  });

  it("should handle resetResults", () => {
    const dirtyState = { results: [{ id: 1 }], loading: true, error: "err" };
    expect(searchReducer(dirtyState, resetResults())).toEqual(initialState);
  });

  it("should handle fetchSongs.pending", () => {
    const action = { type: fetchSongs.pending.type };
    const nextState = searchReducer(initialState, action);
    expect(nextState.loading).toBe(true);
    expect(nextState.error).toBeNull();
  });

  it("should handle fetchSongs.fulfilled", () => {
    const payload = [{ id: 1, title: "Album 1" }];
    const action = { type: fetchSongs.fulfilled.type, payload };
    const nextState = searchReducer(initialState, action);
    expect(nextState.loading).toBe(false);
    expect(nextState.results).toEqual(payload);
  });

  it("should handle fetchSongs.rejected", () => {
    const action = { type: fetchSongs.rejected.type, payload: "Network Error" };
    const nextState = searchReducer(initialState, action);
    expect(nextState.loading).toBe(false);
    expect(nextState.error).toBe("Network Error");
  });
});
