type FavouritesState = string[];

type FavouritesAction = {
  type: "TOGGLE_FAVOURITE";
  payload: string;
};

function favouritesReducer(state: FavouritesState, action: FavouritesAction): FavouritesState {
  switch (action.type) {
    case "TOGGLE_FAVOURITE": {
      const id = action.payload;
      const alreadySaved = state.includes(id);
      if (alreadySaved) {
        return state.filter((favId) => favId !== id);
      }
      return [...state, id];
    }
    default:
      return state;
  }
}

export function initFavourites(): FavouritesState {
  try {
    const stored = localStorage.getItem("favourites");
    if (stored) {
      const parsed = JSON.parse(stored) as unknown;
      if (Array.isArray(parsed)) return parsed as string[];
    }
  } catch {
    //ff
  }
  return [];
}

export default favouritesReducer;
