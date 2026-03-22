import { call, put } from 'redux-saga/effects'
import { HttpRequest } from '../utils/http-request'
const noBackend = false
import {
    POST_RAW_ARTICLE_SUCCESS,
    POST_RAW_ARTICLE_FAILURE,

    IMG_RECOG_SUCCESS,
    IMG_RECOG_FAILURE,

    GEN_E_ARTICLE_SUCCESS,
    GEN_E_ARTICLE_FAILURE,

    LOAD_ARTICLE_SUCCESS,
    LOAD_ARTICLE_FAILURE,

    LOAD_ARTICLE_COMMENT_SUCCESS,
    LOAD_ARTICLE_COMMENT_FAILURE,

    GET_LATEST_ARTICLE_SUCCESS,
    GET_LATEST_ARTICLE_FAILURE,
    
    GET_STAR_ARTICLE_SUCCESS,
    GET_STAR_ARTICLE_FAILURE,

    GET_RANKED_ARTICLE_SUCCESS,
    GET_RANKED_ARTICLE_FAILURE,


    GET_HOME_DETAILS_SUCCESS,
    GET_HOME_DETAILS_FAILURE,

    GET_ART_DICT_SUCCESS,
    GET_ART_DICT_FAILURE,

    GET_ARTS_SUCCESS,
    GET_ARTS_FAILURE,


    GET_ORG_ARTS_SUCCESS,
    GET_ORG_ARTS_FAILURE,

    ART_HEART_SUCCESS,
    ART_HEART_FAILURE,

    E_TODAY_ART_SUCCESS,
    E_TODAY_ART_FAILURE,
}from '../constants'

function* getTdArtsSagas(action) {
  try {
    const url = `art/today_art_rec`
    const response = yield call([HttpRequest, HttpRequest.getData], url)
    let data = response
    yield put({
      type: E_TODAY_ART_SUCCESS,
      todayArtRet: data
    })
  } catch (e) {
    yield put({ type: E_TODAY_ART_FAILURE, todayArtRet: {code: -99, err:'Caught err ' + e.message} })
  }
}

function* setArtHeartSagas(action) {
  try {
    const postData = action.postData
    const artId = postData.articleId
    const org = postData.org
    const user = postData.user
    let url = `art/art_heart/${artId}_${user}`
    if(org.length > 1){
      url = `art/art_heart/${artId}_${user}_${org}`
    }
    const response = yield call([HttpRequest, HttpRequest.putData], url)
    let data = response
    yield put({
      type: ART_HEART_SUCCESS,
      artHeartRet: data
    })
  } catch (e) {
    yield put({ type: ART_HEART_FAILURE, artHeartRet: {code: -99, err:'Caught err ' + e.message} })
  }
}

function* getOrgArtsSagas(action) {
  try {
    const org = action.org
    const url = `art/org_arts/${org}`
    const response = yield call([HttpRequest, HttpRequest.getData], url)
    let data = response
    yield put({
      type: GET_ORG_ARTS_SUCCESS,
      orgArtsRet: data
    })
  } catch (e) {
    yield put({ type: GET_ORG_ARTS_FAILURE, orgArtsRet: {code: -99, err:'Caught err ' + e.message} })
  }
}

function* getAllArtsSagas(action) {
  try {
    let url ='art/get_arts'
    if(noBackend){
      url = 'static/result/allArts.json'
    }
    const response = yield call([HttpRequest, HttpRequest.getData], url)
    let data = response
    if(noBackend){
      yield put({
        type: GET_ARTS_SUCCESS,
        allArtsRet: data
      })
    }else{
      yield put({
        type: GET_ARTS_SUCCESS,
        allArtsRet: data
      })
    }
  } catch (e) {
    yield put({ type: GET_ARTS_FAILURE, allArtsRet: {code: -99, err:'Caught err ' + e.message}})
  }
}

function* postRawArticleSagas(action) {
  try {
    const body = action.postData
    let url = 'art/raw_art/5d274db5cb1fe7682df25696'
    const response = yield call([HttpRequest, HttpRequest.postData], url, body)
    let data = response.data
    data.code = response.code
    yield put({
      type: POST_RAW_ARTICLE_SUCCESS,
      postRawArtRet: data
    })
  } catch (e) {
    yield put({ type: POST_RAW_ARTICLE_FAILURE, postRawArtRet: {code: -99, err:'Caught err ' + e.message}})
  }
}

function* imgRecogSagas(action) {
  try {
    const body = action.postData
    let url = 'art/img_recong'
    const response = yield call([HttpRequest, HttpRequest.postData], url, body)
    yield put({
      type: IMG_RECOG_SUCCESS,
      imgRecogRet: response
    })
  } catch (e) {
    yield put({ type: IMG_RECOG_FAILURE, imgRecogRet: {code: -99, err:'Caught err ' + e.message}})
  }
}

function* getHomeDetailsSagas(action) {
  try {
    const url ='commons/home_details'
    const response = yield call([HttpRequest, HttpRequest.getData], url)
    yield put({
      type: GET_HOME_DETAILS_SUCCESS,
      homeDetailsRet: response.data
    })
  } catch (e) {
    yield put({ type: GET_HOME_DETAILS_FAILURE, homeDetailsRet: {code: -99, err:'Caught err ' + e.message}})
  }
}

function* loadArtContent(action) {
  try {
    const getData = action.getData
    const artId = getData.articleId
    const org = getData.org
    let url = `art/raw_art/${artId}`
    if(org.length > 1){
      url = `art/raw_art/${artId}_${org}`
    }
    if(noBackend){
      url = `static/result/art/${artId}.json`
    }
    const response = yield call([HttpRequest, HttpRequest.getData], url)
    if(noBackend){
      let data = response
      data.code = 0
      yield put({
        type: LOAD_ARTICLE_SUCCESS,
        loadArtRet: data
      })
    }else{
      let data = response.data
      data.code = response.code
      yield put({
        type: LOAD_ARTICLE_SUCCESS,
        loadArtRet: data
      })
    }
  } catch (e) {
    yield put({ type: LOAD_ARTICLE_FAILURE, loadArtRet: {code: -99, err:'Caught err ' + e.message} })
  }
}


function* loadArtDict(action) {
  try {
    const artId = action.artId
    let url = `art/art_dict/${artId}`
    if(noBackend){
      url = `static/result/dict/${artId}.json`
    }
    const response = yield call([HttpRequest, HttpRequest.getData], url)
    if(noBackend){
      let data = response
      data.code = 0
      yield put({
        type: GET_ART_DICT_SUCCESS,
        artDictRet: data
      })
    }else{
      let data = response.data
      data.code = response.code
      yield put({
        type: GET_ART_DICT_SUCCESS,
        artDictRet: data
      })
    }
    
  } catch (e) {
    yield put({ type: GET_ART_DICT_FAILURE, artDictRet: {code: -99, err:'Caught err ' + e.message} })
  }
}

export { postRawArticleSagas, getHomeDetailsSagas, loadArtContent, imgRecogSagas, loadArtDict, getAllArtsSagas, getOrgArtsSagas, setArtHeartSagas, getTdArtsSagas }