import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import SongDetails from "./SongDetails";

// Mock useFetch
jest.mock("../hooks/useFetch", () => ({
  __esModule: true,
  default: () => ({
    data: {
      track: [{ strTrack: "Song1", strArtist: "Art1", strAlbum: "Alb1" }],
    },
    loading: false,
    error: null,
  }),
}));

describe("SongDetails Component Coverage", () => {
  test("muestra detalles de la canción", async () => {
    render(
      <MemoryRouter initialEntries={["/song/1"]}>
        <Routes>
          <Route path="/song/:id" element={<SongDetails />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(await screen.findByText("Song1")).toBeInTheDocument();
    expect(screen.getByText("Artista: Art1")).toBeInTheDocument();
  });
});
