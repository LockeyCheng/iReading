import { 
  LOGIN,
  LOGOUT,
  REGISTER,
  MOD_USER,
  GET_BY_TYPE_ONE_PARAM,
  POST_COMMON,
  GET_USER_INFO,
  LOOKUP_WORD,
  DISPLAY_MSG,
  LOAD_COMMENTS,
  POST_COMMENTS,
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
 } from '../constants'

 const postDictAct = postData => {
  return {
      type: POST_DICT,
      postData,
  }
}

const putDictAct = putData => {
  return {
      type: PUT_DICT,
      putData,
  }
}
 const searchAct = postData => {
  return {
      type: SEARCH,
      postData,
  }
}

const putOrgsAct = putData => {
  return {
      type: PUT_ORGS,
      putData,
  }
}

const getOrgs = userid => {
  return {
      type: G_ORGS,
      userid,
  }
}

 const getOrg = arg => {
  return {
      type: GET_ORG,
      arg,
  }
}

const newOrg = postData => {
  return {
      type: NEW_ORG,
      postData
  }
}

 const upFile = postData => {
  return {
      type: UPLOAD_FILE,
      postData
  }
}

 const postArtHisAct = postData => {
  return {
      type: POST_ART_HIS,
      postData,
  }
}

const putArtHisAct = putData => {
  return {
      type: PUT_ART_HIS,
      putData,
  }
}

 const loadArtHisAct = userid => {
  return {
      type: GET_ART_HIS,
      userid,
  }
}

 const postMywordsAct = postData => {
  return {
      type: POST_WORDS,
      postData,
  }
}

const putMywordsAct = putData => {
  return {
      type: PUT_WORDS,
      putData,
  }
}

 const loadMywords = userid => {
  return {
      type: GET_WORDS,
      userid,
  }
}

 const loginOpen = openStat => {
  return {
    type: LOGIN_OPEN,
    openStat,
  }
}

const postCommentsAct = postData => {
  return {
      type: POST_COMMENTS,
      postData,
  }
}

const loadCommentsAct = matchid => {
  return {
      type: LOAD_COMMENTS,
      matchid,
  }
}

 const displayMsg = msg => {
  return {
    type: DISPLAY_MSG,
    msg,
  }
}

 const lookupWordAct = word => {
  return {
      type: LOOKUP_WORD,
      word,
  }
}

 const login = postData => {
    return {
      type: LOGIN,
      postData,
      displayClass: 'show',
    }
  }

  const logout = () => {
    return {
      type: LOGOUT
    }
  }

  const register = postData => {
    return {
      type: REGISTER,
      postData,
    }
  }

  const modifyUser = postData => {
    return {
      type: MOD_USER,
      postData,
    }
  }

  const getByOneParam = params => {
    return {
      type: GET_BY_TYPE_ONE_PARAM,
      params,
    }
  }

  const postCommonAct = postData => {
    return {
      type: POST_COMMON,
      postData,
    }
  }
  
  const getUserInfo = params => {
    return {
      type: GET_USER_INFO,
      params,
    }
  }

  export { 
    postArtHisAct,
    putArtHisAct,
    loadArtHisAct,
    upFile,
    newOrg,
    getOrg,
    getOrgs,
    putOrgsAct,
    searchAct,
    postDictAct,
    putDictAct,
    login, getByOneParam, postCommonAct, logout, register, modifyUser, getUserInfo, lookupWordAct, displayMsg, loadCommentsAct, postCommentsAct, loginOpen, loadMywords, postMywordsAct, putMywordsAct }