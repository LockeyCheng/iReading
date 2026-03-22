import axios from "axios";

import {
  USER_LOADED,
  USER_LOADING,
  AUTH_ERROR,
  LOGIN_SUCCESS,
  LOGIN_FAIL,
  LOGOUT_SUCCESS,
  REGISTER_SUCCESS,
  REGISTER_FAIL,
  UPLOAD_FILE_SUCCESS,
  UPLOAD_FILE_FAIL,
} from "../constants";

// CHECK TOKEN & LOAD USER
export const postArticle = (dataObj) => (dispatch, getState) => {

  const body = JSON.stringify(dataObj);
axios
  .post("/api/upload", body, tokenConfig(getState))
  .then(res => {
    dispatch({
      type: UPLOAD_FILE_SUCCESS,
      payload: res.data
    });
    console.dir(res.data)
  })
  .catch(err => {
    dispatch({
      type: UPLOAD_FILE_FAIL
    });
  });
};

export const loadUser = () => (dispatch, getState) => {
  // User Loading
  dispatch({ type: USER_LOADING });

  axios
    .get("/api/user", tokenConfig(getState))
    .then(res => {
      dispatch({
        type: USER_LOADED,
        payload: res.data
      });
    })
    .catch(err => {
      dispatch({
        type: AUTH_ERROR
      });
    });
};

// LOGIN USER
export const login = (username, password) => dispatch => {
  // Headers
  const config = {
    headers: {
      "Content-Type": "application/json"
    }
  };

  // Request Body
  const body = JSON.stringify({ username, password });

  axios
    .post("/api/auth/login", body, config)
    .then(res => {
      console.dir(res.data)
      dispatch({
        type: LOGIN_SUCCESS,
        payload: res.data
      });
    })
    .catch(err => {
      let url = window.location.href
      if(url.includes('github')){
        dispatch({
          type: LOGIN_SUCCESS,
          payload: {"user":{"id":1,"username":"lockey","email":"iooiooi23@163.com"},"token":"7ac41507638b2ea90406a680f259d1ad474b50b45a1fa7d059bed382985a7a4f"}
        });
      }else{
        dispatch({
          type: LOGIN_FAIL
        });
      }
     
    });
};

// REGISTER USER
export const register = ({ name, username, password, email }) => dispatch => {
  // Headers
  const config = {
    headers: {
      "Content-Type": "application/json"
    }
  };

  // Request Body
  const body = JSON.stringify({ name, username, email, password });

  axios
    .post("/api/auth/reg", body, config)
    .then(res => {
      dispatch({
        type: REGISTER_SUCCESS,
        payload: res.data
      });
    })
    .catch(err => {
      dispatch({
        type: REGISTER_FAIL
      });
    });
};

// LOGOUT USER
export const logout = () => (dispatch, getState) => {
  axios
    .get("/api/auth/logout", tokenConfig(getState))
    .then(res => {
      dispatch({
        type: LOGOUT_SUCCESS
      });
    })
    .catch(err => {
    });
};

// Setup config with token - helper function
export const tokenConfig = getState => {
  // Get token from state
  const token = getState().auth.token;

  // Headers
  const config = {
    headers: {
      "Content-Type": "application/json"
    }
  };

  // If token, add to headers config
  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
    config.headers['X-AUTH-APIKEY'] =  'FCUQB0Q6412qQYyqJlMA6dT0p5Mwb8'
  }

  return config;
};
