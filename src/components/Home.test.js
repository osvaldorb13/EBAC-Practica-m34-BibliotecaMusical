import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import Home from "./Home";
import libraryReducer from "../redux/slices/librarySlice";
import searchReducer from "../redux/slices/searchSlice";

const createTestStore = (preloadedState) => {
  return configureStore({
    reducer: {
      search: searchReducer,
      library: libraryReducer,
    },
    preloadedState,
  });
};

// Mock dependencies
jest.mock("./SearchBar", () => () => <div data-testid="search-bar" />);
jest.mock("./SearchResults", () => () => <div data-testid="search-results" />);
jest.mock("./Library", () => () => <div data-testid="library" />);

describe("Home Component Coverage", () => {
  test("muestra estados de carga y error", () => {
    const store = createTestStore();
    const { rerender } = render(
      <Provider store={store}>
        <Home loading={true} filteredSongs={[]} />
      </Provider>,
    );
    expect(screen.getByText(/cargando/i)).toBeInTheDocument();

    rerender(
      <Provider store={store}>
        <Home error="Fallo" filteredSongs={[]} handleRetry={() => {}} />
      </Provider>,
    );
    expect(screen.getByText(/problema al cargar/i)).toBeInTheDocument();
  });
});
