import React, { Component } from "react";
import { connect } from "react-redux";
import classNames from 'classnames'
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import { 
  postArtHisAct,
  loadArtById, loadDictById, lookupWordAct, loadCommentsAct, postCommentsAct, displayMsg, getUserInfo, setArtHeart, loginOpen, loadMywords, postMywordsAct, putMywordsAct } from "../actions";
import Button from '@material-ui/core/Button'
import Dialog from '@material-ui/core/Dialog';
import MuiDialogTitle from '@material-ui/core/DialogTitle';
import MuiDialogContent from '@material-ui/core/DialogContent';
import MuiDialogActions from '@material-ui/core/DialogActions';
import Divider from '@material-ui/core/Divider'
import CircularProgress from '@material-ui/core/CircularProgress';
import IconButton from '@material-ui/core/IconButton';
import CloseIcon from '@material-ui/icons/Close';
import Autorenew from '@material-ui/icons/Autorenew'
import Grow from '@material-ui/core/Grow';
import TextField from '@material-ui/core/TextField'
import ExpandLess from '@material-ui/icons/ExpandLess'
import ExpandMore from '@material-ui/icons/ExpandMore'
import AddIcon from '@material-ui/icons/Add'
import Favorite from '@material-ui/icons/Favorite';
import FavoriteBorder from '@material-ui/icons/FavoriteBorder';
import cookie from 'react-cookies'

const DialogContent = withStyles(theme => ({
  root: {
    margin: 0,
    padding: `${theme.spacing.unit}px ${theme.spacing.unit * 2}px`,
  },
}))(MuiDialogContent);

const DialogActions = withStyles(theme => ({
  root: {
    borderTop: `1px solid ${theme.palette.divider}`,
    margin: 0,
    padding: theme.spacing.unit,
  },
}))(MuiDialogActions);

const styles = theme => ({
  root: {
    width: '100%',
  },
  appBar:{
    background: '#4c3c67',
  },
  articlePar:{
    fontSize: '1.1em',
    color:'#4c2556',
    padding: '5px 0px',
    textIndent: 5,
  },
  inlineBlock:{
    display: 'inline-block',
  },
  dialogTitle: {
    minWidth: '256px',
    borderBottom: `1px solid ${theme.palette.divider}`,
    margin: 0,
    padding: theme.spacing.unit * 2,
  },
  wordsLev:{
    fontSize: '0.6em',
    marginRight: '8px',
    padding: '2px',
    borderRadius: '3px',
    background: '#e6fffe',
    color: '#4e227d',
  },
  wordsLookSubTitle: {
    fontSize: '1.1em'
  },
  wordsLookItem:{
    textIndent: 6,
    margin: 6
  },
  wordsItemDiv:{
    marginTop: 0,
  },
  progress: {
    margin: theme.spacing.unit * 2,
  },
  lookupWord:{
    padding: '2px',
    borderRadius: '3px',
    color:'#a02c2c',
  },
  opDiv:{
    position: 'fixed',
    right: 3,
    bottom: '50%',
  },
  opBtnMain:{
    display: 'inline-block',
    padding: '6px',
    background: '#fff4ed',
    borderRadius: '50%',
    position: 'absolute',
    right: 0,
    color:'#ff893a'
  },
  opBtn0:{
    display: 'inline-block',
    padding: '6px',
    background: '#00d6cc',
    borderRadius: '50%',
    position: 'absolute',
    right: -2,
    top: -42,
    color: '#e6fffa',
  },
  opBtn1:{
    display: 'inline-block',
    padding: '6px',
    background: '#00d6cc',
    borderRadius: '50%',
    position: 'absolute',
    right: 23,
    top: -27,
    color: '#e6fffa',
  },
  opBtn2:{
    display: 'inline-block',
    padding: '6px',
    background: '#00d6cc',
    borderRadius: '50%',
    position: 'absolute',
    right: 33,
    color: '#e6fffa',
  },
  opBtn3:{
    display: 'inline-block',
    padding: '6px',
    background: '#00d6cc',
    borderRadius: '50%',
    position: 'absolute',
    right: 23,
    top: 27,
    color: '#e6fffa',
  },
  opBtn4:{
    display: 'inline-block',
    padding: '6px',
    background: '#00d6cc',
    borderRadius: '50%',
    position: 'absolute',
    right: -2,
    top: 40,
    color: '#e6fffa',
  },
  articleMoreDiv: {
    background: '#fcfffd',
    width: '100%',
    position: 'fixed',
    bottom: '0',
    left: '0',
    zIndex: '11',
    
  },
  articleMoreContent:{
    maxHeight: '356px',
    overflowY: 'scroll',
  },
  closeButton: {
    position: 'absolute',
    right: theme.spacing.unit/2,
    top: 0,
    color: 'gray',
    padding: theme.spacing.unit
  },
  statisticP: {
    padding: theme.spacing.unit/4,
    marginBottom: 0,
  },
  statisticTitle:{
    color: '#753232'
  },
  statisticContent:{
    color:'#46735e'
  },
  wordSpan: {
    display: 'inline-block',
    padding: '3px',
    borderRadius: '3px',
    background: '#efffff',
    margin: '2px',
  },
  poster: {
    width: '90%',
    minHeight: 100,
    marginLeft: '5%',
    borderRadius: 5
  },
  commentDate:{
    position: 'absolute',
    marginTop: 12,
    right: 12,
  },
  commentItem:{
    borderBottom: 'solid 1px #dadada',
    padding: 4
  },
  colorAvatar: {
    width: 23,
    height: 23,
    borderRadius: '50%',
    textAlign: 'center',
    margin: 10,
    color: '#fff',
    display: 'inline-block',
    backgroundColor: '#85b1ad',
  },
  arComt:{
    padding: '2px 12px'
  }
})

const fullLinkPre = window.location.href
let testMode = false
if(fullLinkPre.includes('github')){
  testMode = true
}
let articleData = {}
const articleItemMap = {
  dashboard:'文章数据',
  word: '生词测评',
  comment: '评论注释',
  link:'相关链接',
  share:'分享'
}
let articleId = ''
let theRequest = {}
let readyTime = new Date()
let timerAddHis = null
export class ArticlePage extends Component {
  constructor(props) {
    super(props)
    this.state = {
      open: false,
      lookupWord:'',
      loadingTime: 0,
      articleMore: false,
      starYes: false,
      articleMoreItem: '',
      articleMoreDiv: false,
      wordDict: false,
      shareArt: false,
      addComment: false,
      Err: [],
      newComment: '',
      heartOp: false,
      userid: '',
      myWords: false,
      opd: [],
    }
  }

  componentWillMount(){
    let url = location.href
    url = url.substr(url.indexOf('?')+1)
    if (url.indexOf("id") != -1) {
      let strs = url.split("&");
      for(let i = 0; i < strs.length; i ++) {
          theRequest[strs[i].split("=")[0]]=(strs[i].split("=")[1]);
      }
    }
    articleId = theRequest.id
    let org = ''
    if(theRequest.org){
      org = theRequest.org
    }
    this.props.loadArtById({articleId:articleId ,org: org})
    if(localStorage.userId){
      let userId = localStorage.userId
      this.setState({
        userid: userId
      })
      this.props.loadMywords(userId)
    }
  }

  addHis = () =>{
    if(localStorage.userId && this.props.loadArtRet.title){
      let now = new Date()
      let nowStamp = now.getTime()
      let data={
        userId: localStorage.userId,
        artId: theRequest.id,
        data:{
            title: this.props.loadArtRet.title,
            poster: this.props.loadArtRet.poster,
            date: nowStamp,
            rtime: nowStamp - readyTime.getTime()
        } 
      }
      this.props.postArtHisAct(data)
    }
  }

  componentDidMount(){
    this.props.loadDictById(theRequest.id)
    if(JSON.stringify(this.props.userInfoRet) === '{}'){
      let credentials = cookie.load('credentials')
      if(credentials && credentials.id){
        let userid = credentials.id
        this.setState({userid:userid})
        this.props.getUserInfo(userid)      
      }
    }
    if(this.props.commentsRet.data){
      this.props.loadCommentsAct(theRequest.id)
    }
    setTimeout(()=>{this.addHis()},10000)
    timerAddHis = setInterval(()=>{this.addHis()},80000)
  }

  componentWillUnmount(){
    this.addHis()
    clearInterval(timerAddHis)
  }

  componentDidUpdate(){
    if(!this.state.myWords && this.props.myWordsRet.code === 0){
      let myWords = JSON.parse(JSON.stringify(this.props.myWordsRet.data.details)) || {}
      this.setState({
        myWords: myWords
      })
    }
    if(JSON.stringify(this.props.setHeartRet) !== '{}' && this.state.heartOp){
      this.setState({
        heartOp: false
      })
      if(this.state.starYes){
        let allHearts = this.props.loadArtRet.hearts.length
        let extraInfo = allHearts> 0 ? ('，您和 '+this.props.loadArtRet.hearts.join(',')+'等'+this.props.loadArtRet.hearts.length+'人进行了相同操作') : ''
        this.props.displayMsg("ok:笔芯成功"+extraInfo)
      }else{
        this.props.displayMsg("err:诛心成功")
      }
    }
  }

  handleChange = e => {
    let name = e.target.name
    let val = e.target.value
    this.setState({ [name]: val, Err: this.state.Err.filter(c => c !== name)})
  }

  onChange = e => this.setState({ [e.target.name]: e.target.value });

  lookUpWord = e =>{
    let alphas='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let word = e.target.innerText
    if(!alphas.includes(word.charAt(0))){
      word = word.substr(1)
    }
    if(!alphas.includes(word.charAt(0))){
      word = word.substr(1)
    }
    if(!alphas.includes(word.charAt(word.length-1))){
      word = word.substr(0,word.length-1)
    }
    if(!alphas.includes(word.charAt(word.length-1))){
      word = word.substr(0,word.length-1)
    }
    if(!alphas.includes(word.charAt(word.length-1))){
      word = word.substr(0,word.length-1)
    }
    if(word.length <=1){
      return false
    }
    let finalWord = word.trim()
    let wordDict = this.props.loadArtRet[finalWord] || false
    let wordsDict = this.props.artDictRet.details
    if(!wordDict){
      let word1 = finalWord.substr(0,finalWord.length-1)
      for(let i in wordsDict){
        if(i.startsWith(word1)){
          wordDict = wordsDict[i]
          break
        }
      }
      if(finalWord.length >= 4){
        if(!wordDict){
          word1 = finalWord.substr(0,finalWord.length-2)
          for(let i in wordsDict){
            if(i.startsWith(word1)){
              wordDict = wordsDict[i]
              break
            }
          }
          if(finalWord.length >= 5){
            if(!wordDict){
              word1 = finalWord.substr(0,finalWord.length-3)
              for(let i in wordsDict){
                if(i.startsWith(word1)){
                  wordDict = wordsDict[i]
                  break
                }
              }
              if(finalWord.length >= 6){
                if(!wordDict){
                  word1 = finalWord.substr(0,finalWord.length-4)
                  for(let i in wordsDict){
                    if(i.startsWith(word1)){
                      wordDict = wordsDict[i]
                      break
                    }
                  }
                }
              }
             
            }
          }
        }
      }
    }
    if(!wordDict){
      this.props.lookupWordAct(finalWord.toLowerCase())
    }
    this.setState({open: true, articleMore:false,lookupWord: finalWord, wordDict: wordDict })
  }

  handleClickOpen = () => {
    this.setState({
      open: true,
    });
  };

  handleClose = () => {
    this.setState({ open: false });
  };

  playAudio = e => {
    var word = this.state.lookupWord
    var youdaoWordAudio = 'https://dict.youdao.com/dictvoice?audio='+word+'&type=1'
    var x = document.createElement("AUDIO");
    x.setAttribute("src", youdaoWordAudio);
    x.setAttribute("autoplay", "autoplay");
    document.getElementById('audioArea').innerHTML=x
  }

  reLoadArticle  = e => {
    this.setState({loadingTime: this.state.loadingTime+1})
  }

  handleWordsInFile  = e => {
    if(!this.props.userInfoRet.data && this.props.loginRet.code !== 0 ){
      this.props.displayMsg("err:此操作仅限登陆用户")
      this.props.loginOpen(true)
      return false
    }
    let myWords = {}
    let lookupWord = this.state.lookupWord
    if(this.state.myWords && JSON.stringify(this.state.myWords) !== '{}'){
      myWords = JSON.parse(JSON.stringify(this.state.myWords))
    }
    if(myWords[lookupWord]){
      delete myWords[lookupWord]
      let data = {
        userId: this.state.userid,
        details: myWords
      }
      this.props.putMywordsAct(data)
    }else{
      let wordDict = this.state.wordDict
      myWords[lookupWord] = {}
      if(wordDict){
        myWords[lookupWord] = {pr:[wordDict.pron.peg,wordDict.pron.pam],cn:wordDict.ex,ct:(new Date()).getTime(),lv:1,mt:''}
      }else{
        wordDict = this.props.wordLookupRet.details ? this.props.wordLookupRet.details : wordDict
        if(wordDict){
          myWords[lookupWord] = {pr:[wordDict.pron.peg,wordDict.pron.pam],cn:wordDict.ex,ct:(new Date()).getTime(),lv:1,mt:''}
        }
      }
      let data = {
        userId: this.state.userid,
        details: myWords
      }
      if(Object.keys(myWords).length === 1){
        this.props.postMywordsAct(data)
      }else{
        this.props.putMywordsAct(data)
      }
    }
    this.setState({
      myWords: myWords
    })
  }

  handleArticleMore  = e => {
    this.setState({
      articleMore: !this.state.articleMore
    })
  }

  handleStarYes = name => e => {
    if(!this.props.userInfoRet.data && this.props.loginRet.code !== 0 ){
      this.props.displayMsg("err:此操作仅限登陆用户")
      this.props.loginOpen(true)
      return false
    }
    let username = this.props.userInfoRet.data ? this.props.userInfoRet.data.username : this.props.loginRet.user_claims.username
    let data = {
      articleId: theRequest.id,
      org: this.props.loadArtRet.orgBelong,
      user: username
    }
    this.props.setArtHeart(data)
    this.setState({
      heartOp: true,
      starYes: name === 'unset' ? false : true,
      opd: [...this.state.opd,'starYes'],
    })
  }

  showMore = name => e =>{
    this.setState({articleMoreItem:name, articleMoreDiv: true})
  }

  onCloseArticleMoreDiv = ()=>{
    this.setState({articleMoreDiv: false})
  }

  loadComments = e => {
    this.props.loadCommentsAct(theRequest.id)
  }

  addComments  = e => {
    if(this.state.newComment && this.state.addComment){
      if(!this.props.userInfoRet.data && this.props.loginRet.code !== 0 ){
        this.props.displayMsg("err:请您登陆后再次提交评论")
        this.props.loginOpen(true)
        return false
      }
      let username = this.props.userInfoRet.data ? this.props.userInfoRet.data.username : this.props.loginRet.user_claims.username
      this.props.postCommentsAct({id:theRequest.id,comment:this.state.newComment,username:username,org:this.props.loadArtRet.orgBelong})
    }else{
      this.setState({
        addComment: true,
        Err: [...this.state.Err, 'newComment'],
      })
    }
    
  }

  render() {
    let { classes, loadArtRet, artDictRet, wordLookupRet, commentsRet, postCommentsRet, userInfoRet} = this.props
    let artComments = commentsRet.data ? commentsRet.data.details : false
    let { opd, open, lookupWord, autoPlayEn, autoPlayAm, loadingTime, myWords, articleMore, starYes, articleMoreItem, articleMoreDiv, wordDict, shareArt, addComment, newComment, Err} =this.state
    let wordsInFile = myWords ? Object.keys(myWords) : []
    const article = loadArtRet.content ? loadArtRet.content : false
    const articleTitle = loadArtRet.title ? loadArtRet.title : ''
    const readingIndex = loadArtRet.readingIndex ? readingIndex.readingIndex : 5

    let readingIndexStar = Array(Math.floor(readingIndex)).fill(0)
    let readingIndexNo = Array(Math.floor(Math.floor(5 - readingIndex))).fill(0)
    let readingIndexHalf = 5-readingIndexStar.length-readingIndexNo.length
    let poster = loadArtRet.poster ? loadArtRet.poster : false
    let keyWords = loadArtRet.keywords ? (loadArtRet.keywords).split(',') : []
    let toughWords = loadArtRet.toughwords ? loadArtRet.toughwords : []
    if(!wordDict){
      wordDict = wordLookupRet.details ? wordLookupRet.details : wordDict
    }
    let articlePs = []
    if(article){
      articlePs = article.split('\n')
    }
    let qrImg = 'static/qrimg/'+articleId+'.png'
    let pubTime = (new Date()).toLocaleString()
    if(loadArtRet.createTime){
      pubTime = (new Date(loadArtRet.createTime)).toLocaleString()
    }
    let allComments = postCommentsRet.code === 0 ? (loadArtRet.comments? loadArtRet.comments+1 : 1) : (loadArtRet.comments ? loadArtRet.comments : 0)
    if(!opd.includes('starYes')){
      let userName = userInfoRet.data ? userInfoRet.data.name : false
      let setHeartLst = loadArtRet.hearts ? loadArtRet.hearts : []
      starYes = setHeartLst.includes(userName)
    }
    return (
      <div className="col-md-12 m-auto">

      <Dialog
          onClose={this.handleClose}
          aria-labelledby="customized-dialog-title"
          open={open}
        >
          <MuiDialogTitle disableTypography className={classes.dialogTitle}>
            <Typography variant="h5"><span className={classes.lookupWord}>{lookupWord}</span>{wordsInFile.includes(lookupWord) ? <span onClick={this.handleWordsInFile} className="fa fa-flag" style={{margin: 8, fontSize:'0.8em',color:'#f16826'}}></span> :<span onClick={this.handleWordsInFile} className="fa fa-flag-o" style={{margin: 8, fontSize:'0.8em',color: '#69908c'}}></span>}</Typography>
            <p style={{marginBottom: '-0.5em'}}><span className={classes.wordsLev}>CET_6</span><span className={classes.wordsLev}>GRE</span></p>
          </MuiDialogTitle>
          <DialogContent>
          {wordDict ? (<div>
            
            {wordDict &&
            <div className={classes.wordsItemDiv}>
            {wordDict.pron && wordDict.pron.peg && <p onClick={this.playAudio} className={classes.wordsLookItem}>{wordDict.pron.peg && wordDict.pron.peg.includes('英')? '': '英 '}{wordDict.pron.peg} 
            <span className='fa fa-volume-up' style={{color:"#3aaf9f"}}></span>
            </p>}
            {wordDict.pron && wordDict.pron.pam && <p onClick={this.playAudio} className={classes.wordsLookItem}>{wordDict.pron.pam && wordDict.pron.pam.includes('美')? '': '美 '}{wordDict.pron.pam}
            <span className='fa fa-volume-up' style={{color:"#3aaf9f"}}></span>
            </p>}
            </div>
            }
            <Divider style={{marginBottom: '8px'}}/>
           
            {wordDict && wordDict.ex && <div className={classes.wordsItemDiv}>
            {wordDict.ex.map((i,idx)=>(
              <p key={idx} className={classes.wordsLookItem}>{i}</p>
            ))}
            </div>}
          </div>):(
            <div style={{textAlign:'center'}}>
              <CircularProgress className={classes.progress} />
            </div>
          )} 
          
          </DialogContent>
          <DialogActions>
            <Button onClick={this.handleClose} color="primary">
              Got it
            </Button>
          </DialogActions>
        </Dialog>
      <AppBar position="static" className={classes.appBar}>
            <Toolbar style={{minHeight:'76px',padding: '8px 0'}}>
            <Typography variant="h6" style={{width: '100%',textAlign:'center',color: '#fff'}}>
            <p>阅读指数： 
            {readingIndexStar.map((item,idx)=>(<i key={idx} className='fa fa-star'></i>))}
            {readingIndexHalf > 0 && <i className='fa fa-star-half-o'></i>}
            {readingIndexNo && readingIndexNo.map((item,idx)=>(<i key={idx} className='fa fa-star-o'></i>))}
            </p>
            </Typography>
            </Toolbar>
          </AppBar>
        <div className="card-body">
        {article ? <div style={{paddingBottom: 23}}>
        <div className={classes.opDiv}>
        {articleMore ? (<span onClick={this.handleArticleMore} className={classNames(classes.opBtnMain,'fa fa-remove')}></span>):(<span onClick={this.handleArticleMore} className={classNames(classes.opBtnMain,'fa fa-paw')}></span>) }
          <Grow
            in={articleMore}
            style={{ transformOrigin: '0 0 0' }}
            {...(articleMore ? { timeout: 300 } : {})}
          >
            <span onClick={this.showMore('dashboard')} className={classNames(classes.opBtn0,'fa fa-dashboard')}></span>
          </Grow>
          <Grow
            in={articleMore}
            style={{ transformOrigin: '0 0 0' }}
            {...(articleMore ? { timeout: 900 } : {})}
          >
            <span onClick={this.showMore('word')} className={classNames(classes.opBtn1,'fa fa-wordpress')}></span>
          </Grow>
          <Grow
            in={articleMore}
            style={{ transformOrigin: '0 0 0' }}
            {...(articleMore ? { timeout: 1300 } : {})}
          >
            <span onClick={this.showMore('comment')} className={classNames(classes.opBtn2,'fa fa-commenting')}></span>
          </Grow>
          <Grow
            in={articleMore}
            style={{ transformOrigin: '0 0 0' }}
            {...(articleMore ? { timeout: 1800 } : {})}
          >
            <span onClick={this.showMore('link')} className={classNames(classes.opBtn3,'fa fa-link')}></span>
          </Grow>
          <Grow
            in={articleMore}
            style={{ transformOrigin: '0 0 0' }}
            {...(articleMore ? { timeout: 2100 } : {})}
          >
            <span onClick={this.showMore('share')} className={classNames(classes.opBtn4,'fa fa-share-alt')}></span>
          </Grow>
        </div>
        <h4 style={{textAlign:'center',borderLeft:'solid 2px #ff771b',borderRadius: 4}}>{articleTitle.split(' ').map((word,idx1)=><span key={idx1} className={classes.inlineBlock} style={{margin:3}}onClick={this.lookUpWord}>{word}</span>)}{starYes ? <span onClick={this.handleStarYes('unset')} className="fa fa-heart" style={{margin: 8, fontSize:'0.8em',color:'#f16826'}}></span> :<span onClick={this.handleStarYes('set')} className="fa fa-heart-o" style={{margin: 8, fontSize:'0.8em',color: '#69908c'}}></span>}</h4>
        {poster && <div style={{width:'100%'}}>
        <img src={poster ? poster : qrImg} className={classes.poster}/>
        </div>}
        {articlePs.map((par,idx)=>(par!== ''  &&
          <p className={classes.articlePar} key={idx}>
          {par.split(' ').map((word,idx1)=><span key={idx1} className={classes.inlineBlock} onClick={this.lookUpWord}>{word}</span>)}
        </p>
        ))}
        {loadArtRet && loadArtRet.publisher && <div style={{color:'#644680'}}><p>文章来源： {loadArtRet.source}</p><p>由 {loadArtRet.publisher} 发布于 {pubTime}</p></div>}
        <Divider/>
        <p style={{textAlign:'center',width:'96%'}}>
          {addComment && postCommentsRet.code !== 0 && <TextField
                error={Err.includes('newComment')}
                style={{marginTop: 8}}
                label="新评论"
                onChange={this.handleChange}
                name="newComment"
                value={newComment}
                multiline
                InputLabelProps={{
                  shrink: true,
                }}
                fullWidth
                rows={2}
                variant="outlined"
              />}
          {allComments > 0 && <Button
            style={{margin:4,color:'#9f82ad'}}
            onClick={this.loadComments}
            component='span'
    >查看评论({allComments})</Button>}

          {postCommentsRet.code !== 0 && <Button
            style={{margin:4,color:'#9f82ad'}}
            onClick={this.addComments}
            component='span'
          >{!addComment ? '添加评论': '提交评论'}</Button>}
          </p>
          {artComments && <div>
            {Object.keys(artComments).map((c,idx)=>(<div key={idx} className={classes.commentItem}>
              <p><span className={classes.colorAvatar}>{c.slice(0,1)}</span>{c}<span className={classes.commentDate}>{(new Date(artComments[c].t*1000)).toLocaleString()}</span></p>
              <p className={classes.arComt}>{artComments[c].comment}</p>
            </div>))}
          </div>}
          
        </div>:<div>Loading Article...{loadingTime !== 0 && loadingTime+'times'} <Autorenew onClick={this.reLoadArticle}/></div>}
        </div>
        <span id="audioArea" style={{display: 'none'}}></span>

        <Grow
            in={articleMoreDiv}
            style={{ transformOrigin: '10 20 10' }}
            {...(articleMoreDiv ? { timeout: 600 } : {})}
            className={classes.articleMoreDiv}
          >
          <div>
            
              <Typography variant="h6" style={{padding: 8,fontSize: '1em',color: '#00bf9c'}}>
                {articleItemMap[articleMoreItem]}
                <IconButton aria-label="Close" className={classes.closeButton} onClick={this.onCloseArticleMoreDiv}>
                  <CloseIcon />
                </IconButton>
              </Typography>
              <Divider/>
            <DialogContent style={{maxHeight: 300, overflow: 'scroll'}}>
              {
                articleMoreItem === 'dashboard' && <div>
                  <p className={classes.statisticP}><span className={classes.statisticTitle}>总词汇：</span><span className={classes.statisticContent}>{loadArtRet.allwords}</span></p>
                  <p className={classes.statisticP}><span className={classes.statisticTitle}>去重词汇：</span><span className={classes.statisticContent}>{loadArtRet.wordsset}</span></p>
                  <p className={classes.statisticP}><span className={classes.statisticTitle}>高阶词汇({toughWords.length})：</span>
                  <p className={classes.statisticContent}>
                  {toughWords.map((word,idx)=>(
                    <span key={idx} className={classes.wordSpan} onClick={this.lookUpWord}>{word}</span>
                  ))}
                  </p>
                  </p>
                  <p className={classes.statisticP}><span className={classes.statisticTitle}>高频词汇({keyWords.length})</span>
                  <p className={classes.statisticContent}>
                  {keyWords.map((word,idx)=>(
                    <span key={idx} className={classes.wordSpan} onClick={this.lookUpWord}>{word}</span>
                  ))}
                  </p>
                  </p>
                </div>
              }
              {articleMoreItem === 'share' && <div style={{padding: 12}}><p style={{textAlign:'center'}}>请分享此文章的二维码给你的好友或者学伴。</p><p style={{'textAlign':'center'}}><img src={qrImg} style={{width:'66%'}}/></p><Divider/></div>}
            </DialogContent>
          </div>
        </Grow>
      </div>
    );
  }
}

ArticlePage.propTypes = {
  classes: PropTypes.object,
  history: PropTypes.object,
  loadArtById: PropTypes.func.isRequired,
  loadDictById: PropTypes.func.isRequired,
  lookupWordAct: PropTypes.func.isRequired,
  loadCommentsAct: PropTypes.func.isRequired,
  postCommentsAct: PropTypes.func.isRequired,
  loadArtRet: PropTypes.object,
  artDictRet: PropTypes.object,
  wordLookupRet: PropTypes.object,
  postCommentsRet: PropTypes.object,
  commentsRet: PropTypes.object,
  userInfoRet: PropTypes.object,
  displayMsg : PropTypes.func.isRequired,
  getUserInfo: PropTypes.func.isRequired,
  setArtHeart: PropTypes.func.isRequired,
  loadMywords: PropTypes.func.isRequired,
  postMywordsAct: PropTypes.func.isRequired,
  putMywordsAct: PropTypes.func.isRequired,
  postArtHisAct: PropTypes.func.isRequired,
  loginOpen: PropTypes.func,
  setHeartRet: PropTypes.object,
  loginRet: PropTypes.object,
  myWordsRet: PropTypes.object,
  postMywordsRet: PropTypes.object,
  putMywordsRet: PropTypes.object,
  postArtHisRet: PropTypes.object,
}

ArticlePage.defaultProps = {
  loadArtRet: {},
  artDictRet: {},
  wordLookupRet: {},
  postCommentsRet:{},
  commentsRet:{},
  userInfoRet:{},
  setHeartRet:{},
  loginRet:{},
  myWordsRet:{},
  postMywordsRet:{},
  putMywordsRet:{},
  postArtHisRet:{},
}

function mapStateToProps(state) {
  return {
    loadArtRet: state.getArt.loadArtRet,
    artDictRet: state.artDict.artDictRet,
    wordLookupRet: state.lookupWord.wordLookupRet,
    postCommentsRet: state.postComments.postCommentsRet,
    commentsRet: state.loadComments.commentsRet,
    userInfoRet: state.userInfo.userInfoRet,
    setHeartRet : state.artHeart.artHeartRet,
    loginRet: state.login.loginRet,
    myWordsRet: state.mywords.myWordsRet,
    putMywordsRet: state.putMywords.putMywordsRet,
    postMywordsRet: state.postMywords.postMywordsRet,
    postArtHisRet: state.postArtHis.postArtHisRet,
  }
}

const Article = connect(mapStateToProps,{postArtHisAct,loadArtById, loadDictById, lookupWordAct, loadCommentsAct, postCommentsAct, displayMsg, getUserInfo, setArtHeart, loginOpen, loadMywords, postMywordsAct, putMywordsAct })(ArticlePage)

export default withStyles(styles, { withTheme: true })(Article)