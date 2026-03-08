import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchSongs = createAsyncThunk(
  "search/fetchSongs",
  async (query, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `https://www.theaudiodb.com/api/v1/json/2/searchalbum.php?s=${encodeURIComponent(
          query,
        )}`,
      );
      if (!response.ok) {
        throw new Error("Error en la petición a la API");
      }
      const data = await response.json();

      if (!data || !data.album) {
        return [];
      }

      return data.album.map((album) => ({
        id: parseInt(album.idAlbum),
        title: album.strAlbum,
        artist: album.strArtist,
        album: album.strAlbum,
        image: album.strAlbumThumb || "https://placehold.co/300?text=No+Image",
      }));
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const initialState = {
  results: [],
  loading: false,
  error: null,
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    resetResults: (state) => {
      state.results = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSongs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSongs.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload;
      })
      .addCase(fetchSongs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ocurrió un error inesperado";
      });
  },
});

export const { resetResults } = searchSlice.actions;
export default searchSlice.reducer;
