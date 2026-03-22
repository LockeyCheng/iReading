import { call, put } from 'redux-saga/effects'
import { HttpRequest } from '../utils/http-request'

import { 
  LOGIN_FAILURE,
  LOGIN_SUCCESS,
  GET_BY_TYPE_ONE_PARAM_SUCCESS,
  GET_BY_TYPE_ONE_PARAM_FAILURE,
  POST_COMMON_SUCCESS,
  POST_COMMON_FAILURE,
  REGISTER_SUCCESS,
  REGISTER_FAIL,
  MOD_USER_SUCCESS,
  MOD_USER_FAILURE,
  GET_USER_INFO_SUCCESS,
  GET_USER_INFO_FAILURE,
  LOOKUP_WORD_SUCCESS,
  LOOKUP_WORD_FAILURE,
  DISPLAY_MSG_SUCCESS,
  DISPLAY_MSG_FAILURE,
  LOAD_COMMENTS_SUCCESS,
  LOAD_COMMENTS_FAILURE,
  POST_COMMENTS_SUCCESS,
  POST_COMMENTS_FAILURE,
  LOGIN_OPEN_DONE,

  GET_WORDS_SUCCESS,
  GET_WORDS_FAILURE,

  POST_WORDS_SUCCESS,
  POST_WORDS_FAILURE,

  PUT_WORDS_SUCCESS,
  PUT_WORDS_FAILURE,

  GET_ART_HIS_SUCCESS,
  GET_ART_HIS_FAILURE,

  POST_ART_HIS_SUCCESS,
  POST_ART_HIS_FAILURE,

  PUT_ART_HIS_SUCCESS,
  PUT_ART_HIS_FAILURE,

  UPLOAD_FILE_SUCCESS,
  UPLOAD_FILE_FAILURE,

  NEW_ORG_SUCCESS,
  NEW_ORG_FAILURE,

  GET_ORG_SUCCESS,
  GET_ORG_FAILURE,

  PUT_ORG_SUCCESS,
  PUT_ORG_FAILURE,

  G_ORGS_S,
  G_ORGS_F,

  PUT_ORGS_S,
  PUT_ORGS_F,

  SEARCH_S,
  SEARCH_F,

  POST_DICT_S,
  POST_DICT_F,

  PUT_DICT_S,
  PUT_DICT_F,

} from '../constants'
import cookie from 'react-cookies'

let retData = {err:''}
let postReqRet = {err:''}

function* postDictSagas(action){
  try {
    const postData = action.postData
    let key = postData.word || postData.phrase
    let userid = localStorage.userId || '5d484aa80d7ae51bd7ed27e3'
    postData.modUser = userid
    const url = `commons/word_lookup/${key}`
    const response = yield call([HttpRequest, HttpRequest.postData], url, postData)
    yield put({
      type: POST_DICT_S,
      postDictRet: response
    })
  } catch (e) {
    yield put({ type: POST_DICT_F, postDictRet: {code: -99, err:'Caught err ' + e.message} })
  }
}

function* putDictSagas(action){
  try {
    let putData = action.putData
    let key = putData.word || putData.phrase
    let userid = localStorage.userId || '5d484aa80d7ae51bd7ed27e3'
    putData.modUser = userid
    const url = `commons/word_lookup/${key}`
    const response = yield call([HttpRequest, HttpRequest.putData], url, putData)
    yield put({
      type: PUT_DICT_S,
      putDictRet: response
    })
  } catch (e) {
    yield put({ type: PUT_DICT_F, putDictRet: {code: -99, err:'Caught err ' + e.message} })
  }
}


function* searchSagas(action){
  try {
    const postData = action.postData
    let userid = localStorage.userId || '5d484aa80d7ae51bd7ed27e3'
    const url = `commons/search/${userid}`
    const response = yield call([HttpRequest, HttpRequest.postData], url, postData)
    yield put({
      type: SEARCH_S,
      searchRet: response
    })
  } catch (e) {
    yield put({ type: SEARCH_F, searchRet: {code: -99, err:'Caught err ' + e.message} })
  }
}

function* putOrgsSagas(action){
  try {
    const putData = action.putData
    const userid = putData.userid
    const url = `commons/orgs_ctrl/${userid}`
    const response = yield call([HttpRequest, HttpRequest.putData], url, putData)
    yield put({
      type: PUT_ORGS_S,
      putOrgsRet: response
    })
  } catch (e) {
    yield put({ type: PUT_ORGS_F, putOrgsRet: {code: -99, err:'Caught err ' + e.message} })
  }
}


function* getOrgsSagas(action) {
  try {
    let userid = action.userid
    const url = `commons/orgs_ctrl/${userid}`
    const response = yield call([HttpRequest, HttpRequest.getData], url)
    yield put({
      type: G_ORGS_S,
      getOrgsRet: response
    })
  } catch (e) {
    yield put({ type: G_ORGS_F, getOrgsRet: {code: -99, err:'Caught err ' + e.message} })
  }
}

function* getOrgSagas(action) {
  try {
    const arg = action.arg
    const url = `commons/org_ctrl/${arg}`
    const response = yield call([HttpRequest, HttpRequest.getData], url)
    let data = response.data
    data.code = response.code
    yield put({
      type: GET_ORG_SUCCESS,
      getOrgRet: data
    })
  } catch (e) {
    yield put({ type: GET_ORG_FAILURE, getOrgRet: {code: -99, err:'Caught err ' + e.message} })
  }
}

function* newOrgSagas(action){
  try {
    const postData = action.postData
    const url = `commons/org_ctrl/5d3bc1ebeee741a6acece65f`
    const response = yield call([HttpRequest, HttpRequest.postData], url, postData)
    let data = response.data
    data.code = response.code
    yield put({
      type: NEW_ORG_SUCCESS,
      postOrgRet: response
    })
  } catch (e) {
    yield put({ type: NEW_ORG_FAILURE, postOrgRet: {code: -99, err:'Caught err ' + e.message} })
  }
}


function* upFileSagas(action) {
  try {
    let postData = action.postData
    let body = postData.data
    let type = postData.type
    let url = `commons/upload_file/${type}`
    const response = yield call([HttpRequest, HttpRequest.postData], url, body)
    yield put({
      type: UPLOAD_FILE_SUCCESS,
      upFileRet: response
    })
  } catch (e) {
    yield put({ type: UPLOAD_FILE_FAILURE, upFileRet: {code: -99, err:'Caught err ' + e.message}})
  }
}

function* postArtHisSagas(action){
  try {
    const postData = action.postData
    const userid = postData.userId
    const url = `commons/myart_his/${userid}`
    const response = yield call([HttpRequest, HttpRequest.postData], url, postData)
    let data = response.data
    data.code = response.code
    yield put({
      type: POST_ART_HIS_SUCCESS,
      postArtHisRet: response
    })
  } catch (e) {
    yield put({ type: POST_ART_HIS_FAILURE, postArtHisRet: {code: -99, err:'Caught err ' + e.message} })
  }
}

function* putArtHisSagas(action){
  try {
    const putData = action.putData
    const userid = putData.userId
    const url = `commons/myart_his/${userid}`
    const response = yield call([HttpRequest, HttpRequest.putData], url, putData)
    let data = response.data
    data.code = response.code
    yield put({
      type: PUT_ART_HIS_SUCCESS,
      putArtHisRet: data
    })
  } catch (e) {
    yield put({ type: PUT_ART_HIS_FAILURE, putArtHisRet: {code: -99, err:'Caught err ' + e.message} })
  }
}


function* loadArtHisSagas(action){
  try {
    const userid = action.userid
    const url = `commons/myart_his/${userid}`
    const response = yield call([HttpRequest, HttpRequest.getData], url)
    yield put({
      type: GET_ART_HIS_SUCCESS,
      getArtHisRet: response
    })
  } catch (e) {
    yield put({ type: GET_ART_HIS_FAILURE, getArtHisRet: {code: -99, err:'Caught err ' + e.message} })
  }
}

function* postMywordsSagas(action){
  try {
    const postData = action.postData
    const userid = postData.userId
    const url = `commons/mywords/${userid}`
    const response = yield call([HttpRequest, HttpRequest.postData], url, postData)
    let data = response.data
    data.code = response.code
    yield put({
      type: POST_WORDS_SUCCESS,
      postMywordsRet: response
    })
  } catch (e) {
    yield put({ type: POST_WORDS_FAILURE, postMywordsRet: {code: -99, err:'Caught err ' + e.message} })
  }
}

function* putMywordsSagas(action){
  try {
    const putData = action.putData
    const userid = putData.userId
    const url = `commons/mywords/${userid}`
    const response = yield call([HttpRequest, HttpRequest.putData], url, putData)
    let data = response.data
    data.code = response.code
    yield put({
      type: PUT_WORDS_SUCCESS,
      putMywordsRet: data
    })
  } catch (e) {
    yield put({ type: PUT_WORDS_FAILURE, putMywordsRet: {code: -99, err:'Caught err ' + e.message} })
  }
}


function* loadMywordsSagas(action){
  try {
    const userid = action.userid
    const url = `commons/mywords/${userid}`
    const response = yield call([HttpRequest, HttpRequest.getData], url)
    yield put({
      type: GET_WORDS_SUCCESS,
      myWordsRet: response
    })
  } catch (e) {
    yield put({ type: GET_WORDS_FAILURE, myWordsRet: {code: -99, err:'Caught err ' + e.message} })
  }
}

function* loginOpenSagas(action) {
    yield put({
      type: LOGIN_OPEN_DONE,
      openStat: action.openStat
    })
}

function* postCommentsSagas(action){
  try {
    const body = action.postData
    const matchid = body.id
    const org = body.org
    const url = `commons/comments/${matchid}_${org}`
    const response = yield call([HttpRequest, HttpRequest.postData], url, body)
    let data = response.data
    data.code = response.code
    yield put({
      type: POST_COMMENTS_SUCCESS,
      postCommentsRet: data
    })
  } catch (e) {
    yield put({ type: POST_COMMENTS_FAILURE, postCommentsRet: {code: -99, err:'Caught err ' + e.message} })
  }
}


function* loadCommentsSagas(action){
  try {
    const matchid = action.matchid
    const url = `commons/comments/${matchid}`
    const response = yield call([HttpRequest, HttpRequest.getData], url)
    yield put({
      type: LOAD_COMMENTS_SUCCESS,
      commentsRet: response
    })
  } catch (e) {
    yield put({ type: LOAD_COMMENTS_FAILURE, commentsRet: {code: -99, err:'Caught err ' + e.message} })
  }
}

function* displayMsgSagas(action) {
  let msg = action.msg
  try {
    yield put({
      type: DISPLAY_MSG_SUCCESS,
      msg: msg
    })
  } catch (e) {
    yield put({ type: DISPLAY_MSG_FAILURE, msg: msg })
  }
}

function* getUserInfoSagas(action) {
  try {
    let id = action.params
    let url = `auth/user/${id}`
    const response = yield call([HttpRequest, HttpRequest.getData], url)
    yield put({
      type: GET_USER_INFO_SUCCESS,
      userInfoRet: response
    })
  } catch (e) {
    yield put({ type: GET_USER_INFO_FAILURE, userInfoRet: {code: -99, err:'Caught err ' + e.message} })
  }
}

function* getByOneParam(action) {
  try {
    let data = action.params
    let type = data.type
    const url = data.url
    retData[type] = null
    const response = yield call([HttpRequest, HttpRequest.getData], url)
    yield put({
      type: GET_BY_TYPE_ONE_PARAM_SUCCESS,
      getData: JSON.parse(JSON.stringify(retData))
    })
  } catch (e) {
    retData.err = e
    yield put({ type: GET_BY_TYPE_ONE_PARAM_FAILURE, getData: retData})
  }
}

function* postCommonSagas(action) {
  try {
    const body = action.postData
    let url = body.url
    const response = yield call([HttpRequest, HttpRequest.postData], url, body)
    if(response.data.code === 0) {
      console.log(0)
    }else{
     console.log(-1)
    }
    yield put({
      type: POST_COMMON_SUCCESS,
      postRetData: JSON.parse(JSON.stringify(postReqRet))
    })
  } catch (e) {
    postReqRet.err = e
    yield put({ type: POST_COMMON_FAILURE, postRetData: postReqRet})
  }
}

function* login(action) {
  try {
    const body = action.postData
    if(JSON.stringify(body) === '{}'){
      yield put({ type: LOGIN_SUCCESS, loginRet: {code: 100} })
    }else{
      const url = 'auth/login'
      const response = yield call([HttpRequest, HttpRequest.postData], url, body)
      if (response.code === 0) {
        localStorage['userId'] = response.data.user_claims.id
        let access_token = response.data.access_token
        let apiKey = response.data.user_claims.apiAccess ? response.data.user_claims.apiKeys[0]:null
        let credentials={
          access_token: access_token,
          apiKey: apiKey,
          id: response.data.user_claims.id,
          admin: response.data.admin
        }
        cookie.save('credentials', credentials, {
          path: '/',
          maxAge: 60 * 60 * 24*2,
        })
      }
      let data = response.data
      data.code = response.code
      yield put({ type: LOGIN_SUCCESS, loginRet: data })
    }
  } catch (e) {
    yield put({ type: LOGIN_FAILURE, loginRet: {code: -99, msg: 'Failed to connect the server!'}})
  }
}

function* register(action) {
  try {
    const url = 'auth/reg'
    const body = action.postData
    const response = yield call([HttpRequest, HttpRequest.postData], url, body)
    if (response.code === 0) {
      localStorage['userId'] = response.data.user_claims.id
      let access_token = response.data.access_token
      let apiKey = response.data.user_claims.apiAccess ? response.data.user_claims.apiKeys[0]:null
      let credentials={
        access_token: access_token,
        apiKey: apiKey,
        id: response.data.user_claims.id
      }
      cookie.save('credentials', credentials, {
        path: '/',
        maxAge: 60 * 60 * 24*2,
      })
    }
    let data = response.data
    data.code = response.code
    yield put({ type: REGISTER_SUCCESS, registerRet: data })
  } catch (e) {
    yield put({ type: REGISTER_FAIL, registerRet: {code: -99, msg: 'Failed to connect the server!'}})
  }
}

function* modifyUser(action) {
  try {
    const body = action.postData
    let id = body.id
    const url = `auth/user/${id}`
    const response = yield call([HttpRequest, HttpRequest.putData], url, body)
    yield put({
      type: MOD_USER_SUCCESS,
      modUserRet: response.data
    })
  } catch (e) {
    yield put({ type: MOD_USER_FAILURE, modUserRet: {code: -99, err:'Caught err ' + e.message} })
  }
}


function* lookupWord(action) {
  try {
    const word = action.word
    const url = `commons/word_lookup/${word}`
    const response = yield call([HttpRequest, HttpRequest.getData], url)
    let data = response.data
    data.code = response.code
    yield put({
      type: LOOKUP_WORD_SUCCESS,
      wordLookupRet: data
    })
  } catch (e) {
    yield put({ type: LOOKUP_WORD_FAILURE, wordLookupRet: {code: -99, err:'Caught err ' + e.message} })
  }
}

export { 
  postArtHisSagas,
  putArtHisSagas,
  loadArtHisSagas,
  upFileSagas,
  newOrgSagas,
  getOrgSagas,
  getOrgsSagas,
  putOrgsSagas,
  searchSagas,
  putDictSagas,
  postDictSagas,
  login, register, modifyUser, getByOneParam, postCommonSagas, getUserInfoSagas, lookupWord, displayMsgSagas, loadCommentsSagas, postCommentsSagas, loginOpenSagas, loadMywordsSagas, postMywordsSagas, putMywordsSagas }
