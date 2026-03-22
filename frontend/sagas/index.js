import { takeLatest } from 'redux-saga/effects'
import {
    LOGIN,
    GET_BY_TYPE_ONE_PARAM,
    POST_COMMON,
    POST_RAW_ARTICLE,
    LOAD_ARTICLE,
    GET_HOME_DETAILS,
    IMG_RECOG,
    REGISTER,
    MOD_USER,
    GET_USER_INFO,
    GET_ART_DICT,
    LOOKUP_WORD,
    DISPLAY_MSG,
    GET_ARTS,
    GET_ORG_ARTS,
    LOAD_COMMENTS,
    POST_COMMENTS,
    ART_HEART,
    E_TODAY_ART,
    LOGIN_OPEN,
    GET_WORDS,
    PUT_WORDS,
    POST_WORDS,
    GET_ART_HIS,
    POST_ART_HIS,
    PUT_ART_HIS,
    UPLOAD_FILE,

    NEW_ORG,
    GET_ORG,
    PUT_ORG,

    G_ORGS,
    PUT_ORGS,
    SEARCH,

    POST_DICT,
    PUT_DICT,
}from '../constants'

import { 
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
    login, register, getByOneParam, postCommonSagas, modifyUser, getUserInfoSagas, lookupWord, displayMsgSagas, loadCommentsSagas, postCommentsSagas, loginOpenSagas, loadMywordsSagas, postMywordsSagas, putMywordsSagas } from './utils_sagas'
import { imgRecogSagas, postRawArticleSagas, getHomeDetailsSagas, loadArtContent, loadArtDict, getAllArtsSagas, getOrgArtsSagas, setArtHeartSagas, getTdArtsSagas } from './article_sagas'

function* rootSagas() {
    yield takeLatest(POST_DICT, postDictSagas)
    yield takeLatest(PUT_DICT, putDictSagas)
    yield takeLatest(PUT_ORGS, putOrgsSagas)
    yield takeLatest(GET_ART_HIS, loadArtHisSagas)
    yield takeLatest(POST_ART_HIS, postArtHisSagas)
    yield takeLatest(PUT_ART_HIS, putArtHisSagas)
    yield takeLatest(POST_COMMON, postCommonSagas)
    yield takeLatest(GET_BY_TYPE_ONE_PARAM, getByOneParam)
    yield takeLatest(LOGIN, login)
    yield takeLatest(REGISTER, register)
    yield takeLatest(IMG_RECOG, imgRecogSagas)
    yield takeLatest(POST_RAW_ARTICLE, postRawArticleSagas)
    yield takeLatest(LOAD_ARTICLE, loadArtContent)
    yield takeLatest(GET_HOME_DETAILS, getHomeDetailsSagas)
    yield takeLatest(MOD_USER, modifyUser)
    yield takeLatest(GET_USER_INFO, getUserInfoSagas)
    yield takeLatest(GET_ART_DICT, loadArtDict)
    yield takeLatest(LOOKUP_WORD, lookupWord)
    yield takeLatest(DISPLAY_MSG, displayMsgSagas)
    yield takeLatest(GET_ARTS, getAllArtsSagas)
    yield takeLatest(GET_ORG_ARTS, getOrgArtsSagas)
    yield takeLatest(LOAD_COMMENTS, loadCommentsSagas)
    yield takeLatest(POST_COMMENTS, postCommentsSagas)
    yield takeLatest(ART_HEART, setArtHeartSagas)
    yield takeLatest(E_TODAY_ART, getTdArtsSagas)
    yield takeLatest(LOGIN_OPEN, loginOpenSagas)
    yield takeLatest(GET_WORDS, loadMywordsSagas)
    yield takeLatest(PUT_WORDS, putMywordsSagas)
    yield takeLatest(POST_WORDS, postMywordsSagas)
    yield takeLatest(UPLOAD_FILE, upFileSagas)
    yield takeLatest(NEW_ORG, newOrgSagas)
    yield takeLatest(GET_ORG, getOrgSagas)
    yield takeLatest(G_ORGS, getOrgsSagas)
    yield takeLatest(SEARCH, searchSagas)
  }
  
  export { rootSagas }