import axios from "axios";
import { tokenConfig } from "./auth";

import { 
    GET_LEADS,
    DELETE_LEAD,
    ADD_LEAD,
    UPLOAD_FILE_SUCCESS,
    UPLOAD_FILE_FAIL,
    POST_ARTICLE_SUCCESS,
    POST_ARTICLE_FAIL,
    SPY_SUCCESS,
    SPY_FAIL,
    LOAD_ARTICLE_SUCCESS,
    LOAD_ARTICLE_FAIL,
 } from "../constants";

 export const postArticle = data => (dispatch, getState) => {
    axios
      .post("/api/post_article", data, tokenConfig(getState))
      .then(res => {
        dispatch({
          type: POST_ARTICLE_SUCCESS,
          payload: res.data
        });
      })
      .catch(err => {
        dispatch({
          type: POST_ARTICLE_FAIL
        });
      });
  };

export const filterWords = data => (dispatch, getState) => {
  axios
    .post("/api/spygo", data, tokenConfig(getState))
    .then(res => {
      dispatch({
        type: SPY_SUCCESS,
        payload: res.data
      });
    })
    .catch(err => {
      dispatch({
        type: SPY_FAIL
      });
    });
};


export const UploadFile = data => (dispatch, getState) => {
    axios
      .post("/api/upload", data, tokenConfig(getState))
      .then(res => {
        dispatch({
          type: UPLOAD_FILE_SUCCESS,
          payload: res.data
        });
      })
      .catch(err => {
        dispatch({
          type: UPLOAD_FILE_FAIL
        });
      });
  };

  export const loadArticle = id => dispatch => {
    const config = {
      headers: {
        "Content-Type": "application/json"
      }
    };
    // Request Body
    const body = JSON.stringify({id:id});
    axios
    .post(`/api/article`, body, config)
    .then(res => {
      dispatch({
        type: LOAD_ARTICLE_SUCCESS,
        payload: res.data
      });
    })
    .catch(err => {
      dispatch({
        type: LOAD_ARTICLE_FAIL
      });
    });
  };

// GET LEADS
export const getLeads = () => (dispatch, getState) => {
  axios
    .get("/api/auth/test", tokenConfig(getState))
    .then(res => {
      dispatch({
        type: GET_LEADS,
        payload: res.data
      });
    })
    .catch(err =>
      console.log(err)
    );
};

// DELETE LEAD
export const deleteLead = id => (dispatch, getState) => {
  axios
    .delete(`/api/funcs/${id}/`, tokenConfig(getState))
    .then(res => {
      dispatch({
        type: DELETE_LEAD,
        payload: id
      });
    })
    .catch(err => console.log(err));
};

// ADD LEAD
export const addLead = lead => (dispatch, getState) => {
  axios
    .post("/api/funcs/", lead, tokenConfig(getState))
    .then(res => {
      dispatch({
        type: ADD_LEAD,
        payload: res.data
      });
    })
    .catch(err =>
      console.log(err)
    );
};
