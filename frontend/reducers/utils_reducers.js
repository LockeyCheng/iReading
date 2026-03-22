import { 
  LOGIN, 
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  GET_BY_TYPE_ONE_PARAM,
  GET_BY_TYPE_ONE_PARAM_SUCCESS,
  GET_BY_TYPE_ONE_PARAM_FAILURE,
  POST_COMMON,
  POST_COMMON_SUCCESS,
  POST_COMMON_FAILURE,
  REGISTER,
  REGISTER_SUCCESS,
  REGISTER_FAIL,
  MOD_USER,
  MOD_USER_SUCCESS,
  MOD_USER_FAILURE,
  GET_USER_INFO,
  GET_USER_INFO_SUCCESS,
  GET_USER_INFO_FAILURE,
  LOOKUP_WORD,
  LOOKUP_WORD_SUCCESS,
  LOOKUP_WORD_FAILURE,
  DISPLAY_MSG,
  DISPLAY_MSG_SUCCESS,
  DISPLAY_MSG_FAILURE,
  LOAD_COMMENTS,
  LOAD_COMMENTS_SUCCESS,
  LOAD_COMMENTS_FAILURE,
  POST_COMMENTS,
  POST_COMMENTS_SUCCESS,
  POST_COMMENTS_FAILURE,
  LOGIN_OPEN,
  LOGIN_OPEN_DONE,
  GET_WORDS,
  GET_WORDS_SUCCESS,
  GET_WORDS_FAILURE,
  POST_WORDS,
  POST_WORDS_SUCCESS,
  POST_WORDS_FAILURE,

  PUT_WORDS,
  PUT_WORDS_SUCCESS,
  PUT_WORDS_FAILURE,

  GET_ART_HIS,
  GET_ART_HIS_SUCCESS,
  GET_ART_HIS_FAILURE,

  POST_ART_HIS,
  POST_ART_HIS_SUCCESS,
  POST_ART_HIS_FAILURE,

  PUT_ART_HIS,
  PUT_ART_HIS_SUCCESS,
  PUT_ART_HIS_FAILURE,

  UPLOAD_FILE,
  UPLOAD_FILE_SUCCESS,
  UPLOAD_FILE_FAILURE,

  NEW_ORG,
  NEW_ORG_SUCCESS,
  NEW_ORG_FAILURE,

  GET_ORG,
  GET_ORG_SUCCESS,
  GET_ORG_FAILURE,

  PUT_ORG,
  PUT_ORG_SUCCESS,
  PUT_ORG_FAILURE,

  G_ORGS,
  G_ORGS_S,
  G_ORGS_F,

  PUT_ORGS,
  PUT_ORGS_S,
  PUT_ORGS_F,

  SEARCH,
  SEARCH_S,
  SEARCH_F,

  POST_DICT,
  POST_DICT_S,
  POST_DICT_F,

  PUT_DICT,
  PUT_DICT_S,
  PUT_DICT_F,

} from '../constants'

const postDictReducer = (state = {...state}, action) => {
  switch (action.type) {
    case POST_DICT:
      return {
        ...state,
        postDictRet:{}
      }
    case POST_DICT_S:
    case POST_DICT_F:
      return {
        ...state,
        postDictRet: action.postDictRet,
      }
    default:
      return state
  }
}
const putDictReducer = (state = {...state}, action) => {
  switch (action.type) {
    case PUT_DICT:
      return {
        ...state,
        putDictRet:{}
      }
    case PUT_DICT_S:
    case PUT_DICT_F:
      return {
        ...state,
        putDictRet: action.putDictRet,
      }
    default:
      return state
  }
}

const searchReducer = (state = {...state}, action) => {
  switch (action.type) {
    case SEARCH:
      return {
        ...state,
        searchRet:{}
      }
    case SEARCH_S:
    case SEARCH_F:
      return {
        ...state,
        searchRet: action.searchRet,
      }
    default:
      return state
  }
}

const putOrgsReducer = (state = {...state}, action) => {
  switch (action.type) {
    case PUT_ORGS:
      return {
        ...state,
        putOrgsRet:{}
      }
    case PUT_ORGS_S:
    case PUT_ORGS_F:
      return {
        ...state,
        putOrgsRet: action.putOrgsRet,
      }
    default:
      return state
  }
}

const getOrgsReducer = (state = {...state}, action) => {
  switch (action.type) {
    case G_ORGS:
      return {
        ...state,
        getOrgsRet: {}
      }
    case G_ORGS_S:
    case G_ORGS_F:
      return {
        ...state,
        getOrgsRet: action.getOrgsRet,
      }
    default:
      return state
  }
}

const getOrgReducer = (state = {...state}, action) => {
  switch (action.type) {
    case GET_ORG:
      return {
        ...state,
        getOrgRet: {}
      }
    case GET_ORG_SUCCESS:
    case GET_ORG_FAILURE:
      return {
        ...state,
        getOrgRet: action.getOrgRet,
      }
    default:
      return state
  }
}

const postOrgReducer = (state = {...state}, action) => {
  switch (action.type) {
    case NEW_ORG:
      return {
        ...state,
        postOrgRet:{}
      }
    case NEW_ORG_SUCCESS:
    case NEW_ORG_FAILURE:
      return {
        ...state,
        postOrgRet: action.postOrgRet,
      }
    default:
      return state
  }
}

const uploadFileReducer = (state = {...state}, action) => {
  switch (action.type) {
    case UPLOAD_FILE:
      return {
        ...state,
        upFileRet:{}
      }
    case UPLOAD_FILE_SUCCESS:
    case UPLOAD_FILE_FAILURE:
      return {
        ...state,
        upFileRet: action.upFileRet
      }
    default:
      return state
  }
}

const postArtHisReducer = (state = {...state}, action) => {
  switch (action.type) {
    case POST_ART_HIS:
      return {
        ...state,
        postArtHisRet:{}
      }
    case POST_ART_HIS_SUCCESS:
    case POST_ART_HIS_FAILURE:
      return {
        ...state,
        postArtHisRet: action.postArtHisRet,
      }
    default:
      return state
  }
}

const putArtHisReducer = (state = {...state}, action) => {
  switch (action.type) {
    case PUT_ART_HIS:
      return {
        ...state,
        putArtHisRet:{}
      }
    case PUT_ART_HIS_SUCCESS:
    case PUT_ART_HIS_FAILURE:
      return {
        ...state,
        putArtHisRet: action.putArtHisRet,
      }
    default:
      return state
  }
}

const loadArtHisReducer = (state = {...state}, action) => {
  switch (action.type) {
    case GET_ART_HIS:
      return {
        ...state,
        getArtHisRet: {}
      }
    case GET_ART_HIS_SUCCESS:
    case GET_ART_HIS_FAILURE:
      return {
        ...state,
        getArtHisRet: action.getArtHisRet,
      }
    default:
      return state
  }
}

const postMywordsReducer = (state = {...state}, action) => {
  switch (action.type) {
    case POST_WORDS:
      return {
        ...state,
        postMywordsRet:{}
      }
    case POST_WORDS_SUCCESS:
    case POST_WORDS_FAILURE:
      return {
        ...state,
        postMywordsRet: action.postMywordsRet,
      }
    default:
      return state
  }
}

const putMywordsReducer = (state = {...state}, action) => {
  switch (action.type) {
    case PUT_WORDS:
      return {
        ...state,
        putMywordsRet:{}
      }
    case PUT_WORDS_SUCCESS:
    case PUT_WORDS_FAILURE:
      return {
        ...state,
        putMywordsRet: action.putMywordsRet,
      }
    default:
      return state
  }
}

const loadMywordsReducer = (state = {...state}, action) => {
  switch (action.type) {
    case GET_WORDS:
      return {
        ...state,
        myWordsRet: {}
      }
    case GET_WORDS_SUCCESS:
    case GET_WORDS_FAILURE:
      return {
        ...state,
        myWordsRet: action.myWordsRet,
      }
    default:
      return state
  }
}

const loginOpenReducer = (state = {...state}, action) => {
  switch (action.type) {
    case LOGIN_OPEN:
      return {
        ...state,
      }
    case LOGIN_OPEN_DONE:
      return {
        ...state,
        openStat: action.openStat,
      }
    default:
      return state
  }
}

const postCommentsReducer = (state = {...state}, action) => {
  switch (action.type) {
    case POST_COMMENTS:
      return {
        ...state,
        postCommentsRet: {}
      }
    case POST_COMMENTS_SUCCESS:
    case POST_COMMENTS_FAILURE:
      return {
        ...state,
        postCommentsRet: action.postCommentsRet,
      }
    default:
      return state
  }
}

const loadCommentsReducer = (state = {...state}, action) => {
  switch (action.type) {
    case LOAD_COMMENTS:
      return {
        ...state,
        commentsRet: {}
      }
    case LOAD_COMMENTS_SUCCESS:
    case LOAD_COMMENTS_FAILURE:
      return {
        ...state,
        commentsRet: action.commentsRet,
      }
    default:
      return state
  }
}

const msgReducer = (state = {...state}, action) => {
  switch (action.type) {
    case DISPLAY_MSG:
      return {
        ...state,
        msg: '',
      }
    case DISPLAY_MSG_SUCCESS:
    case DISPLAY_MSG_FAILURE:
      return {
        ...state,
        msg: action.msg,
      }
    default:
      return state
  }
}
const lookupUserReducer = (state = {...state}, action) => {
  switch (action.type) {
    case LOOKUP_WORD:
      return {
        ...state,
        wordLookupRet: {}
      }
    case LOOKUP_WORD_SUCCESS:
    case LOOKUP_WORD_FAILURE:
      return {
        ...state,
        wordLookupRet: action.wordLookupRet,
      }
    default:
      return state
  }
}

const getUserInfoReducer = (state = {...state}, action) => {
  switch (action.type) {
    case GET_USER_INFO:
      return {
        ...state,
        userInfoRet: {}
      }
    case GET_USER_INFO_SUCCESS:
    case GET_USER_INFO_FAILURE:
      return {
        ...state,
        userInfoRet: action.userInfoRet,
      }
    default:
      return state
  }
}

const getByOneParamReducer = (state = {...state}, action) => {
  switch (action.type) {
    case GET_BY_TYPE_ONE_PARAM:
      return {
        ...state,
        //getData: action.params.type === 'recentJobs' ? state.getData : {}
      }
    case GET_BY_TYPE_ONE_PARAM_SUCCESS:
      return {
        ...state,
        getData: action.getData,
      }
    case GET_BY_TYPE_ONE_PARAM_FAILURE:
      return {
        ...state,
        getData: action.getData,
      }
    default:
      return state
  }
}

const postCommonReducer = (state = {...state}, action) => {
  switch (action.type) {
    case POST_COMMON:
      return {
        ...state,
        postRetData:{}
      }
    case POST_COMMON_SUCCESS:
      return {
        ...state,
        postRetData: action.postRetData,
      }
    case POST_COMMON_FAILURE:
      return {
        ...state,
        postRetData: action.postRetData,
      }
    default:
      return state
  }
}

const loginReducer = (state = {}, action) => {
  switch (action.type) {
    case LOGIN:
      return {
        ...state,
        loginRet: {}
      }
    case LOGIN_SUCCESS:
    case LOGIN_FAILURE:
      return {
        ...state,
        loginRet: action.loginRet
      }
    default:
      return state
  }
}

const registerReducer = (state = {}, action) => {
  switch (action.type) {
    case REGISTER:
      return {
        ...state,
        registerRet: {}
      }
    case REGISTER_SUCCESS:
      return {
        ...state,
        registerRet: action.registerRet
      };
    case REGISTER_FAIL:
      return {
        ...state,
        registerRet: action.registerRet
      }
    default:
      return state
  }
}

const modUserReducer = (state = {}, action) => {
  switch (action.type) {
    case MOD_USER:
      return {
        ...state,
        modUserRet: {}
      }
    case MOD_USER_SUCCESS:
    case MOD_USER_FAILURE:
      return {
        ...state,
        modUserRet: action.modUserRet
      }
    default:
      return state
  }
}

export { 
  loginReducer,
  registerReducer,
  modUserReducer,
  getByOneParamReducer,
  postCommonReducer,
  getUserInfoReducer,
  lookupUserReducer,
  msgReducer,
  loadCommentsReducer,
  postCommentsReducer,
  loginOpenReducer,
  loadMywordsReducer,
  putMywordsReducer,
  postMywordsReducer,
  loadArtHisReducer,
  putArtHisReducer,
  postArtHisReducer,
  uploadFileReducer,
  postOrgReducer,
  getOrgReducer,
  getOrgsReducer,
  putOrgsReducer,
  searchReducer,
  postDictReducer,
  putDictReducer,
}
