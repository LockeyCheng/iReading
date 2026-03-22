import { 
    POST_RAW_ARTICLE,
    IMG_RECOG,
    GEN_E_ARTICLE,
    LOAD_ARTICLE,
    LOAD_ARTICLE_COMMENT,
    GET_HOME_DETAILS,
    GET_ART_DICT,
    GET_ARTS,
    GET_ORG_ARTS,
    ART_HEART,
    E_TODAY_ART,
} from '../constants'

const getTodayArt = () => {
    return {
        type: E_TODAY_ART,
    }
}

const setArtHeart = postData => {
    return {
        type: ART_HEART,
        postData
    }
}

const getOrgArts = org => {
    return {
        type: GET_ORG_ARTS,
        org,
    }
  }

const loadAllArts = () => {
    return {
        type: GET_ARTS,
    }
}

const submitRaw = postData => {
    return {
        type: POST_RAW_ARTICLE,
        postData,
    }
}

const imgRecog = postData => {
    return {
        type: IMG_RECOG,
        postData
    }
}

const genFinalArt = artId => {
    return {
        type: GEN_E_ARTICLE,
        artId,
    }
}

const loadArtById = getData => {
    return {
        type: LOAD_ARTICLE,
        getData
    }
}

const loadDictById = artId => {
    return {
        type: GET_ART_DICT,
        artId
    }
}

const loadArtComment = artId => {
    return {
        type: LOAD_ARTICLE_COMMENT,
        artId,
    }
}

const loadHomeDetails = () => {
    return {
        type: GET_HOME_DETAILS,
    }
}
export { submitRaw, imgRecog, genFinalArt, loadArtById, loadArtComment, loadHomeDetails, loadDictById, loadAllArts, getOrgArts, setArtHeart, getTodayArt }