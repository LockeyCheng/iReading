import React, { Component } from "react";
import { connect } from "react-redux";
import classNames from 'classnames'
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import {loadArticle} from "../../actions/utils";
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
import axios from "axios";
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
    marginTop: 0,//-theme.spacing.unit/2*3,
  },
  progress: {
    margin: theme.spacing.unit * 2,
  },
  lookupWord:{
    padding: '2px',
    borderRadius: '3px',
    color:'#a02c2c',
    //background:'#c7fff2'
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
export class ArticlePage extends Component {
  constructor(props) {
    super(props)
    this.state = {
      open: false,
      lookupWord:'',
      loadingTime: 0,
      wordsInFile: [],
      articleMore: false,
      starYes: false,
      articleMoreItem: '',
      articleMoreDiv: false,
    }
  }

  componentWillMount(){
    let fullLink = window.location.href
    articleId = fullLink.substr(fullLink.lastIndexOf('id=') +3,32)
    if(fullLink.includes('github')){
      axios.get(`static/result/`+articleId+'.json')
      .then(response => (articleData = response))
    }else{
      this.props.loadArticle(articleId)
    }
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
    if(word.length <=2){
      return false
    }
    this.setState({open: true, articleMore:false,lookupWord: word.trim()})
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
    let lookupWord = this.state.lookupWord
    if(this.state.wordsInFile.includes(lookupWord)){
      this.setState({
        wordsInFile: this.state.wordsInFile.filter(c => c !== lookupWord),
      })
    }else{
      this.setState({
        wordsInFile: [...this.state.wordsInFile, lookupWord],
      })
    }
  }

  handleArticleMore  = e => {
    this.setState({
      articleMore: !this.state.articleMore
    })
  }

  handleStarYes  = e => {
    this.setState({
      starYes: !this.state.starYes
    })
  }

  showMore = name => e =>{
    this.setState({articleMoreItem:name, articleMoreDiv: true})
  }

  onCloseArticleMoreDiv = ()=>{
    this.setState({articleMoreDiv: false})
  }

  render() {
    let { classes, data} = this.props
    let fullLink = window.location.href
   if(fullLink.includes('github')){
    data = articleData
   }
    const { open, lookupWord, autoPlayEn, autoPlayAm, loadingTime, wordsInFile, articleMore, starYes, articleMoreItem, articleMoreDiv} =this.state
    const article = data.data ? data.data.article : false
    const articleTitle = data.data ? data.data.title : ''
    const wordsDict = data.data ? data.data.wordsDict : {}
    const readingIndex = data.data ? data.data.readingIndex : 5

    let readingIndexStar = Array(Math.floor(readingIndex)).fill(0)
    let readingIndexNo = Array(Math.floor(Math.floor(5 - readingIndex))).fill(0)
    let readingIndexHalf = 5-readingIndexStar.length-readingIndexNo.length
    let poster = data.data ? data.data.poster : false
    let wordDict = wordsDict[lookupWord] || false
    let keyWords = data.data ? (data.data.keywords).split(',') : []
    let toughWords = data.data ? data.data.toughwords : []
    if(!wordDict){
      let word1 = lookupWord.substr(0,lookupWord.length-1)
      for(let i in wordsDict){
        if(i.startsWith(word1)){
          wordDict = wordsDict[i]
          break
        }
      }
      if(lookupWord.length >= 4){
        if(!wordDict){
          word1 = lookupWord.substr(0,lookupWord.length-2)
          for(let i in wordsDict){
            if(i.startsWith(word1)){
              wordDict = wordsDict[i]
              break
            }
          }
          if(lookupWord.length >= 5){
            if(!wordDict){
              word1 = lookupWord.substr(0,lookupWord.length-3)
              for(let i in wordsDict){
                if(i.startsWith(word1)){
                  wordDict = wordsDict[i]
                  break
                }
              }
              if(lookupWord.length >= 6){
                if(!wordDict){
                  word1 = lookupWord.substr(0,lookupWord.length-4)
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
    let articlePs = []
    if(article){
      articlePs = article.split('\n')
      articlePs.shift()
    }
    let qrImg = 'static/qrimg/'+articleId+'.png'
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
            {wordDict.pron.peg && <p onClick={this.playAudio} className={classes.wordsLookItem}>{wordDict.pron.peg && wordDict.pron.peg.includes('英')? '': '英 '}{wordDict.pron.peg} 
            <span className='fa fa-volume-up' style={{color:"#3aaf9f"}}></span>
            </p>}
            {wordDict.pron.pam && <p onClick={this.playAudio} className={classes.wordsLookItem}>{wordDict.pron.pam && wordDict.pron.pam.includes('美')? '': '美 '}{wordDict.pron.pam}
            <span className='fa fa-volume-up' style={{color:"#3aaf9f"}}></span>
            </p>}
            </div>
            }
            <Divider style={{marginBottom: '8px'}}/>
           
            {wordDict && <div className={classes.wordsItemDiv}>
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
              {articleTitle}{starYes ? <span onClick={this.handleStarYes} className="fa fa-star" style={{margin: 8, fontSize:'0.8em',color:'#f16826'}}></span> :<span onClick={this.handleStarYes} className="fa fa-star-o" style={{margin: 8, fontSize:'0.8em',color: '#69908c'}}></span>}
            </Typography>
            </Toolbar>
          </AppBar>
        <div className="card-body">
        {article ? <div>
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
        <div style={{width:'100%'}}>
          <div style={{width: '50%',display: 'inline-block'}}>{<img src={poster ? poster:qrImg} className={classes.poster}/>}</div>
          <div style={{width: '49%',display: 'inline-block',color:'#a75789',padding:6,position:'absolute'}}>
            {article ? <div><p>阅读指数： 
            {readingIndexStar.map((item,idx)=>(<i key={idx} className='fa fa-star'></i>))}
            {readingIndexHalf > 0 && <i className='fa fa-star-half-o'></i>}
            {readingIndexNo && readingIndexNo.map((item,idx)=>(<i key={idx} className='fa fa-star-o'></i>))}
            </p>
            <p>词汇量：{data.data.allwords}</p>
            <p>去重词汇：{data.data.wordsset}</p>
            <p>建议用时：{data.data.suggestedfocus}</p>
            </div> : '阅读指数...'}
          </div>
        </div>
        {articlePs.map((par,idx)=>(par!== '' &&
          <p className={classes.articlePar} key={idx}>
          {par.split(' ').map((word,idx1)=><span key={idx1} className={classes.inlineBlock} onClick={this.lookUpWord}>{word}</span>)}
        </p>
        ))}
        <p style={{'textAlign':'center'}}><img src={qrImg} style={{width:'66%'}}/></p>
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
                  <p className={classes.statisticP}><span className={classes.statisticTitle}>总词汇：</span><span className={classes.statisticContent}>{data.data.allwords}</span></p>
                  <p className={classes.statisticP}><span className={classes.statisticTitle}>去重词汇：</span><span className={classes.statisticContent}>{data.data.wordsset}</span></p>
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
  loadArticle: PropTypes.func.isRequired,
  data: PropTypes.object,
}

ArticlePage.defaultProps = {
  data: {},
}

function mapStateToProps(state) {
  return {
    isAuthenticated: state.auth.isAuthenticated,
    data: state.utils.data
  }
}

const Article = connect(mapStateToProps,{loadArticle})(ArticlePage)

export default withStyles(styles, { withTheme: true })(Article)