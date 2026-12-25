import {
  SET_CHARACTERS_ERROR,
  SET_CHARACTERS_LOADING,
  SET_CHARACTERS_SUCCESS,
} from "../actionTypes.js";

const inistialState = {
  list: [],
  loading: false,
  error: "",
};

const characterReducer = (state = inistialState, action) => {
  switch (action.type) {
    case SET_CHARACTERS_LOADING:
      return {
        ...state,
        loading: action.payload,
        error: action.payload ? "" : state.error,
      };
    case SET_CHARACTERS_SUCCESS:
      return {
        ...state,
        list: action.payload,
        error: "",
      };
    case SET_CHARACTERS_ERROR:
      return {
        ...state,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default characterReducer;
