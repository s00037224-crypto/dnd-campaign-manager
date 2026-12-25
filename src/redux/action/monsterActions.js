import {
  SET_MONSTERS_LOADING,
  SET_MONSTERS_SUCCESS,
  SET_MONSTERS_ERROR,
  SET_MONSTERS_RANDOM,
} from "../actionTypes.js";

const API_URL = import.meta.env.VITE_DND_API_URL;

export const fetchMonsters = (rating = "") => {
  return async (dispatch, getState) => {
    if (getState().monsters.list[rating]) {
      // If we already have monsters for this rating in the state, don't fetch again
      return;
    }
    dispatch({ type: SET_MONSTERS_LOADING, payload: true });
    try {
      const queryParams = rating ? `?challenge_rating=${rating}` : "";
      const response = await fetch(`${API_URL}/monsters${queryParams}`);
      if (!response.ok) {
        throw new Error("Failed to fetch monsters");
      }
      const data = await response.json();
      dispatch({
        type: SET_MONSTERS_SUCCESS,
        payload: { rating, list: data.results },
      });

      if (rating === "") {
        const random = [...data.results]
          .sort(() => Math.random() - 0.5)
          .slice(0, 5);
        dispatch({ type: SET_MONSTERS_RANDOM, payload: random });
      }
    } catch (error) {
      dispatch({ type: SET_MONSTERS_ERROR, payload: error.message });
    } finally {
      dispatch({ type: SET_MONSTERS_LOADING, payload: false });
    }
  };
};

export default fetchMonsters;
