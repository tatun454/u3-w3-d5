import type { Release } from "../types";

export const ADD_FAVORITE = "ADD_FAVORITE";
export const REMOVE_FAVORITE = "REMOVE_FAVORITE";
export const SET_PLAYER_TRACK = "SET_PLAYER_TRACK";

export const addFavorite = (track: Release) => ({
  type: ADD_FAVORITE,
  payload: track,
});

export const removeFavorite = (trackId: number) => ({
  type: REMOVE_FAVORITE,
  payload: trackId,
});

export const setPlayerTrack = (track: Release) => ({
  type: SET_PLAYER_TRACK,
  payload: track,
});

export const actions = {
  setCurrentTrack: (trackId: string) => ({
    type: "SET_CURRENT_TRACK",
    payload: trackId,
  }),
  playTrack: (trackId: string) => ({ type: "PLAY_TRACK", payload: trackId }),
  pauseTrack: () => ({ type: "PAUSE_TRACK" }),
  toggleFavorite: (trackId: string) => ({
    type: "TOGGLE_FAVORITE",
    payload: trackId,
  }),
  addToRecentlyPlayed: (trackId: string) => ({
    type: "ADD_TO_RECENTLY_PLAYED",
    payload: trackId,
  }),
  setPlaylist: (playlist: string[]) => ({
    type: "SET_PLAYLIST",
    payload: playlist,
  }),
};
