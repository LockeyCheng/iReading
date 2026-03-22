import {
    POST_RAW_ARTICLE,
    POST_RAW_ARTICLE_SUCCESS,
    POST_RAW_ARTICLE_FAILURE,

    IMG_RECOG,
    IMG_RECOG_SUCCESS,
    IMG_RECOG_FAILURE,

    GEN_E_ARTICLE,
    GEN_E_ARTICLE_SUCCESS,
    GEN_E_ARTICLE_FAILURE,

    LOAD_ARTICLE,
    LOAD_ARTICLE_SUCCESS,
    LOAD_ARTICLE_FAILURE,

    LOAD_ARTICLE_COMMENT,
    LOAD_ARTICLE_COMMENT_SUCCESS,
    LOAD_ARTICLE_COMMENT_FAILURE,

    GET_HOME_DETAILS,
    GET_HOME_DETAILS_SUCCESS,
    GET_HOME_DETAILS_FAILURE,

  GET_ART_DICT,
  GET_ART_DICT_SUCCESS,
  GET_ART_DICT_FAILURE,

  GET_ARTS,
  GET_ARTS_SUCCESS,
  GET_ARTS_FAILURE,

  GET_ORG_ARTS,
  GET_ORG_ARTS_SUCCESS,
  GET_ORG_ARTS_FAILURE,

  ART_HEART,
  ART_HEART_SUCCESS,
  ART_HEART_FAILURE,

  E_TODAY_ART,
  E_TODAY_ART_SUCCESS,
  E_TODAY_ART_FAILURE,
}from '../constants'

const getTdArtReducer = (state = {...state}, action) => {
  switch (action.type) {
    case E_TODAY_ART:
      return {
        ...state,
        todayArtRet: {}
      }
    case E_TODAY_ART_SUCCESS:
    case E_TODAY_ART_FAILURE:
      return {
        ...state,
        todayArtRet: action.todayArtRet,
      }
    default:
      return state
  }
}

const setArtHeartReducer = (state = {...state}, action) => {
  switch (action.type) {
    case ART_HEART:
      return {
        ...state,
        artHeartRet:{}
      }
    case ART_HEART_SUCCESS:
    case ART_HEART_FAILURE:
      return {
        ...state,
        artHeartRet: action.artHeartRet
      }
    default:
      return state
  }
}


const getOrgArtsReducer = (state = {...state}, action) => {
  switch (action.type) {
    case GET_ORG_ARTS:
      return {
        ...state,
        orgArtsRet: {}
      }
    case GET_ORG_ARTS_SUCCESS:
    case GET_ORG_ARTS_FAILURE:
      return {
        ...state,
        orgArtsRet: action.orgArtsRet,
      }
    default:
      return state
  }
}

const getAllArts = (state = {...state}, action) => {
  switch (action.type) {
    case GET_ARTS:
      return {
        ...state,
        allArtsRet:{}
      }
    case GET_ARTS_SUCCESS:
    case GET_ARTS_FAILURE:
      return {
        ...state,
        allArtsRet: action.allArtsRet
      }
    default:
      return state
  }
}

const imgRecogReducer = (state = {...state}, action) => {
  switch (action.type) {
    case IMG_RECOG:
      return {
        ...state,
        imgRecogRet:{}
      }
    case IMG_RECOG_SUCCESS:
    case IMG_RECOG_FAILURE:
      return {
        ...state,
        imgRecogRet: action.imgRecogRet
      }
    default:
      return state
  }
}

const postRawArtReducer = (state = {...state}, action) => {
    switch (action.type) {
      case POST_RAW_ARTICLE:
        return {
          ...state,
          postRawArtRet:{}
        }
      case POST_RAW_ARTICLE_SUCCESS:
      case POST_RAW_ARTICLE_FAILURE:
        return {
          ...state,
          postRawArtRet: action.postRawArtRet
        }
      default:
        return state
    }
  }

  const getArtReducer = (state = {...state}, action) => {
    switch (action.type) {
      case LOAD_ARTICLE:
        return {
          ...state,
          loadArtRet:{}
        }
      case LOAD_ARTICLE_SUCCESS:
      case LOAD_ARTICLE_FAILURE:
        return {
          ...state,
          loadArtRet: action.loadArtRet
        }
      default:
        return state
    }
  }

  const getArtDictReducer = (state = {...state}, action) => {
    switch (action.type) {
      case GET_ART_DICT:
        return {
          ...state,
          artDictRet:{}
        }
      case GET_ART_DICT_SUCCESS:
      case GET_ART_DICT_FAILURE:
        return {
          ...state,
          artDictRet: action.artDictRet
        }
      default:
        return state
    }
  }
  const getHomeDetails = (state = {...state}, action) => {
    switch (action.type) {
      case GET_HOME_DETAILS:
        return {
          ...state,
          homeDetailsRet:{}
        }
      case GET_HOME_DETAILS_SUCCESS:
      case GET_HOME_DETAILS_FAILURE:
        return {
          ...state,
          homeDetailsRet: action.homeDetailsRet
        }
      default:
        return state
    }
  }

  export { postRawArtReducer, getArtReducer, getHomeDetails, imgRecogReducer, getArtDictReducer, getAllArts, getOrgArtsReducer, setArtHeartReducer, getTdArtReducer }