import { LOGIN, LOGOUT } from "../actionTypes.js";

const JSON_URL = import.meta.env.VITE_JSON_SERVER_URL;

export const loginUser = (email, password) => {
  return async (dispatch) => {
    const response = await fetch(
      `${JSON_URL}/users?email=${encodeURIComponent(email)}`,
    );
    if (!response.ok) {
      throw new Error("Server error");
    }
    const users = await response.json();
    const user = users[0];

    // se l'utente non esiste, o la password non coincide, ritorna false
    if (!user || user.password !== password) {
      return false;
    }

    const { password: _password, ...safeUser } = user;
    localStorage.setItem("user", JSON.stringify(safeUser));
    dispatch({ type: LOGIN, payload: safeUser });
    return true;
  };
};

export const registerUser = (name, email, role, password) => {
  return async (dispatch) => {
    // 1. controlla se l'email esiste già: GET /users?email=...
    //    se l'array non è vuoto → return false
    const check = await fetch(
      `${JSON_URL}/users?email=${encodeURIComponent(email)}`,
    );
    if (!check.ok) {
      throw new Error("Server error");
    }
    const users = await check.json();
    if (users.length > 0) return false;

    // 2. crea l'utente: POST su `${JSON_URL}/users`
    const response = await fetch(`${JSON_URL}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });
    if (!response.ok) {
      throw new Error("Server error");
    }

    const newUser = await response.json();

    // 3. login automatico: stesse tre righe di loginUser
    //    (safeUser senza password, localStorage, dispatch LOGIN)
    const { password: _password, ...safeUser } = newUser;
    localStorage.setItem("user", JSON.stringify(safeUser));
    dispatch({ type: LOGIN, payload: safeUser });
    return true;
  };
};

export const logoutUser = () => {
  return (dispatch) => {
    localStorage.removeItem("user");
    dispatch({ type: LOGOUT });
  };
};
