import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite, setPlayerTrack } from "../store/actions";
import type { Release } from "../types";
import type { RootState } from "../store";

interface CardMusicProps {
  imageSrc: string;
  title: string;
  subtitle?: string;
  isRadio?: boolean;
  className?: string;
  track: Release;
}

const CardMusic: React.FC<CardMusicProps> = ({
  imageSrc,
  title,
  subtitle,
  isRadio,
  className,
  track,
}) => {
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites);

  const isFavorite = favorites.some((fav: Release) => fav.id === track.id);

  if (!track) return null;

  return (
    <div className={`card bg-secondary text-light h-100 ${className || ""}`}>
      <img src={imageSrc} className="card-img-top" alt={title} />
      <div className="card-body p-2">
        <h5 className="card-title mb-1" style={{ fontSize: "0.9rem" }}>
          {title}
        </h5>
        {subtitle && (
          <p
            className="card-text mb-0"
            style={{ fontSize: "0.8rem", color: "#ccc" }}
          >
            {subtitle}
          </p>
        )}
        {isRadio && (
          <span className="badge bg-dark text-light position-absolute top-0 end-0 m-2">
            Radio
          </span>
        )}
        <div className="d-flex gap-2 mt-2">
          <button
            className="btn btn-outline-light btn-sm d-flex align-items-center"
            onClick={() => dispatch(setPlayerTrack(track))}
            title="Play"
            type="button"
          >
            <i className="bi bi-play-fill me-1"></i> Play
          </button>
          <button
            className={`btn btn-sm d-flex align-items-center ${
              isFavorite ? "btn-danger" : "btn-outline-danger"
            }`}
            onClick={() =>
              isFavorite
                ? dispatch(removeFavorite(track.id))
                : dispatch(addFavorite(track))
            }
            title={
              isFavorite ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"
            }
            type="button"
          >
            <i
              className={`bi ${isFavorite ? "bi-heart-fill" : "bi-heart"} me-1`}
            ></i>
            {isFavorite ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardMusic;
