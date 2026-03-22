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

const initialState = {
  leads: []
};

export default function(state = initialState, action) {
  switch (action.type) {
    case LOAD_ARTICLE_SUCCESS:
      return {
        ...state,
        data: action.payload
      };
    case LOAD_ARTICLE_FAIL:
      return {
        ...state,
        data: action.payload
      };
    case POST_ARTICLE_SUCCESS:
      return {
        ...state,
        data: action.payload
      };
    case POST_ARTICLE_FAIL:
      return {
        ...state,
        data: action.payload
      };
    case UPLOAD_FILE_SUCCESS:
      return {
        ...state,
        data: action.payload
      };
    case UPLOAD_FILE_FAIL:
      return {
        ...state,
        data: action.payload
      };
    case SPY_SUCCESS:
      return {
        ...state,
        data: action.payload
      };
    case SPY_FAIL:
      return {
        ...state,
        data: action.payload
      };
    case GET_LEADS:
      return {
        ...state,
        leads: action.payload
      };
    case DELETE_LEAD:
      return {
        ...state,
        leads: state.leads.filter(lead => lead.id !== action.payload)
      };
    case ADD_LEAD:
      return {
        ...state,
        leads: [...state.leads, action.payload]
      };
    default:
      return state;
  }
}
