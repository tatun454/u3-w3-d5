import { ADD_FAVORITE, REMOVE_FAVORITE, SET_PLAYER_TRACK } from "./actions";
import type { Release } from "../types";

export interface RootState {
  favorites: Release[];
  playerTrack: Release | null;
}

const initialState: RootState = {
  favorites: [],
  playerTrack: null,
};

interface Action {
  type: string;
  payload?: any;
}

export default function rootReducer(
  state = initialState,
  action: Action
): RootState {
  switch (action.type) {
    case ADD_FAVORITE:
      // Evita duplicati
      if (state.favorites.some((track) => track.id === action.payload.id)) {
        return state;
      }
      return {
        ...state,
        favorites: [...state.favorites, action.payload],
      };
    case REMOVE_FAVORITE:
      return {
        ...state,
        favorites: state.favorites.filter(
          (track) => track.id !== action.payload
        ),
      };
    case SET_PLAYER_TRACK:
      return {
        ...state,
        playerTrack: action.payload,
      };
    default:
      return state;
  }
}
