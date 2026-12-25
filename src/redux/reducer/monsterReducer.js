import {
  SET_MONSTERS_SUCCESS,
  SET_MONSTERS_LOADING,
  SET_MONSTERS_ERROR,
  SET_MONSTERS_RANDOM,
} from "../actionTypes.js";

const inistialState = {
  list: {},
  random: [],
  loading: false,
  error: "",
};

const monsterReducer = (state = inistialState, action) => {
  switch (action.type) {
    case SET_MONSTERS_LOADING:
      return {
        ...state,
        loading: action.payload,
        error: action.payload ? "" : state.error,
      };
    case SET_MONSTERS_SUCCESS:
      return {
        ...state,
        list: {
          ...state.list,
          [action.payload.rating]: action.payload.list,
        },
        error: "",
      };
    case SET_MONSTERS_ERROR:
      return {
        ...state,
        error: action.payload,
      };
    case SET_MONSTERS_RANDOM:
      return {
        ...state,
        random: action.payload,
      };
    default:
      return state;
  }
};

export default monsterReducer;
