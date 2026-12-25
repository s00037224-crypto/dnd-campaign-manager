import {
  SET_CHARACTERS_ERROR,
  SET_CHARACTERS_LOADING,
  SET_CHARACTERS_SUCCESS,
} from "../actionTypes.js";

const JSON_URL = import.meta.env.VITE_JSON_SERVER_URL;

export const fetchCharacters = (ownerId) => {
  return async (dispatch) => {
    dispatch({ type: SET_CHARACTERS_LOADING, payload: true });
    try {
      const response = await fetch(`${JSON_URL}/characters?ownerId=${ownerId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch characters");
      }
      const data = await response.json();
      dispatch({
        type: SET_CHARACTERS_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({ type: SET_CHARACTERS_ERROR, payload: error.message });
    } finally {
      dispatch({ type: SET_CHARACTERS_LOADING, payload: false });
    }
  };
};

export default fetchCharacters;
