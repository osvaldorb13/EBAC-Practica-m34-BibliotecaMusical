import React from "react";
import { useParams, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { TrackDetailsPage } from "./SongDetails.styles.ts";

const SongDetails = () => {
  const { id } = useParams();

  const { data, loading, error } = useFetch(
    id ? `https://www.theaudiodb.com/api/v1/json/2/track.php?h=${id}` : null
  );

  if (loading)
    return (
      <div className="loading-message">Cargando detalles de la canción...</div>
    );
  if (error)
    return <div className="error-message">Error al cargar: {error}</div>;
  if (!data || !data.track) return <h2>No se encontró la canción</h2>;

  const track = data.track[0];

  return (
    <TrackDetailsPage>
      <div className="track-info-card">
        <img
          src={
            track.strTrackThumb ||
            track.strAlbumThumb ||
            "https://placehold.co/300?text=No+Image"
          }
          alt={track.strTrack}
        />
        <h2>{track.strTrack}</h2>
        <h3>Artista: {track.strArtist}</h3>
        <p>Álbum: {track.strAlbum}</p>
        <p>Género: {track.strGenre}</p>
        {track.intDuration && (
          <p>
            Duración: {(parseInt(track.intDuration) / 60000).toFixed(2)} min
          </p>
        )}
        {track.strDescriptionEN && (
          <p className="track-description">{track.strDescriptionEN}</p>
        )}
      </div>
      <>
        <Link to="/" className="back-link">
          Volver a inicio
        </Link>
      </>
    </TrackDetailsPage>
  );
};

export default SongDetails;
