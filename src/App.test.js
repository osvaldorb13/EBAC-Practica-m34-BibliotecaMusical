import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import SearchResults from "./components/SearchResults";
import Library from "./components/Library";
import App from "./App";
import libraryReducer, {
  addSong,
  removeSong,
} from "./redux/slices/librarySlice";
import searchReducer, {
  resetResults,
  fetchSongs,
} from "./redux/slices/searchSlice";

// Mock useFetch para evitar actualizaciones de estado asíncronas inesperadas en App
jest.mock("./hooks/useFetch", () => ({
  __esModule: true,
  default: () => ({ data: null, loading: false, error: null }),
}));

// Mock react-router-dom
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  BrowserRouter: ({ children }) => <div>{children}</div>,
  Routes: ({ children }) => <div>{children}</div>,
  Route: ({ element }) => <div>{element}</div>,
  Link: ({ children, to }) => <a href={to}>{children}</a>,
  useNavigate: () => jest.fn(),
  useParams: () => ({ id: "1" }),
}));

// Mock Global Fetch
global.fetch = jest.fn();

const createTestStore = (preloadedState) => {
  return configureStore({
    reducer: {
      search: searchReducer,
      library: libraryReducer,
    },
    preloadedState,
  });
};

describe("Biblioteca Musical - Suite Principal", () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  // 1. Componentes Simples
  test("Header renders title", () => {
    render(<Header appTitle="Biblioteca Musical" />);
    expect(screen.getByText("Biblioteca Musical")).toBeInTheDocument();
  });

  test("SearchBar input interaction", () => {
    const mockSearch = jest.fn();
    render(<SearchBar setSearchQuery={mockSearch} />);
    const input = screen.getByPlaceholderText(/buscar/i);
    fireEvent.change(input, { target: { value: "Queen" } });
    expect(input.value).toBe("Queen");

    const submitButton = screen.getByRole("button", { name: /buscar/i });
    fireEvent.click(submitButton);
    expect(mockSearch).toHaveBeenCalledWith("Queen");
  });

  test("SearchResults list and click", () => {
    const mockAdd = jest.fn();
    const mockSongs = [{ id: "1", title: "S1", artist: "A1" }];
    render(<SearchResults songs={mockSongs} addToLibrary={mockAdd} />);
    expect(screen.getByText("S1")).toBeInTheDocument();
    fireEvent.click(screen.getByText(/agregar/i));
    expect(mockAdd).toHaveBeenCalled();
  });

  // 2. Library
  describe("Library Component", () => {
    test("maneja biblioteca vacía y eliminación", () => {
      const store = createTestStore({ library: [{ id: "1", title: "S1" }] });
      render(
        <Provider store={store}>
          <Library />
        </Provider>,
      );

      expect(screen.getByText("S1")).toBeInTheDocument();
      fireEvent.click(screen.getByText(/eliminar/i));
      expect(screen.queryByText("S1")).not.toBeInTheDocument();
      expect(screen.getByText(/vacía/i)).toBeInTheDocument();
    });
  });

  // 3. Redux Reducers
  describe("Redux Reducers", () => {
    test("librarySlice logic", () => {
      let state = libraryReducer([{ id: "1" }], addSong({ id: "1" }));
      expect(state).toHaveLength(1);
      state = libraryReducer(state, removeSong("1"));
      expect(state).toHaveLength(0);
    });

    test("searchSlice logic including fetch thunk", async () => {
      const store = createTestStore();

      fetch.mockImplementationOnce(() =>
        Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve({
              album: [{ idAlbum: "1", strAlbum: "Alb", strArtist: "Art" }],
            }),
        }),
      );

      await store.dispatch(fetchSongs("query"));
      const state = store.getState().search;
      expect(state.results).toHaveLength(1);
      expect(state.results[0].title).toBe("Alb");

      store.dispatch(resetResults());
      expect(store.getState().search.results).toHaveLength(0);
    });
  });

  // 4. Integración App
  test("App maneja las acciones de búsqueda y agregar a biblioteca", async () => {
    const store = createTestStore();
    render(
      <Provider store={store}>
        <App />
      </Provider>,
    );

    const input = screen.getByPlaceholderText(/buscar/i);
    fireEvent.change(input, { target: { value: "Queen" } });
    const submitButton = screen.getByRole("button", { name: /buscar/i });

    fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            album: [{ idAlbum: "1", strAlbum: "A1", strArtist: "R1" }],
          }),
      }),
    );

    fireEvent.click(submitButton);
    await screen.findByText("A1");

    const addButton = screen.getByText(/agregar/i);
    fireEvent.click(addButton);

    const libraryItems = screen.getAllByText("A1");
    expect(libraryItems.length).toBeGreaterThan(1);
  });
});
