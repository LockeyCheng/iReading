
import React from 'react'
import { connect } from 'react-redux'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { withStyles } from '@material-ui/core/styles'

import {
  Grid,
  Typography,
  FormControl,
  TextField,
  Button,
  CircularProgress,
  Fab,
  AppBar,
  Toolbar,
  InputLabel,
  Select,
  MenuItem
} from '@material-ui/core'
import { NavLink } from 'react-router-dom'
import green from '@material-ui/core/colors/green';
import CheckIcon from '@material-ui/icons/Check';
import CloudUploadOutlined from '@material-ui/icons/CloudUploadOutlined'
import Autorenew from '@material-ui/icons/Autorenew'
import PlayArrow from '@material-ui/icons/PlayArrow'
import FastForward from '@material-ui/icons/FastForward'
import TouchApp from '@material-ui/icons/TouchApp'
import FindInPage from '@material-ui/icons/FindInPage'
import Memory from '@material-ui/icons/Memory'
import LocalLibrary from '@material-ui/icons/LocalLibrary'
import {postArticle, UploadFile, filterWords} from "../../actions/utils";

const fullLink = window.location.href
let testMode = false
if(fullLink.includes('github')){
  testMode = true
}

const styles = theme => ({
  root: {
    width: '100%',
    padding:'4px',
  },
  appBar:{
    background: '#4c3c67',
  },
  checkBox: {
    '&$checked': {
      color: '#9966ff',
    },
  },
  checked: {},
  paper: {
    margin: 'auto',
    color: theme.palette.text.secondary,
    whiteSpace: 'nowrap',
    marginBottom: theme.spacing.unit,
  },
  wrapper: {
    margin: theme.spacing.unit,
    position: 'absolute',
    left: '41%',
    top: '20%',
  },
  buttonSuccess: {
    backgroundColor: green[500],
    '&:hover': {
      backgroundColor: green[700],
    },
  },
  fabProgress: {
    color: green[500],
    position: 'absolute',
    top: -6,
    left: -6,
    zIndex: 1,
  },
  leftIcon: {
    marginRight: theme.spacing.unit,
  },
  goArticleBtn: {
    background: 'linear-gradient(to right, #ebe2ff, #78eaea, #faf0ff)',
    color: '#8a44bf',
    border:'solid 0.5px #b6fffc',
    borderRadius: '23px',
  },
  formControl:{
    margin: '6px 0px',
  }
})

const spyEngines=[
  {
    val: 'economist',
    name: 'The Economist'
  },{
    val: 'test',
    name: 'Test'
  }
]
class Creation extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      tmpArticle: '',
      article:'',
      articleTitle: '',
      articlePoster: '',
      hardWords: '',
      loading: false,
      tmpWord: '',
      spying: false,
      spyEngine: 'economist',
      spyLink:'',
      spyResult:'',
      Err: '',
    }
  }

  handleChange = e => {
    let name = e.target.name
    let val = e.target.value
    this.setState({ [name]: val ,loading: false, spying:false})
  }

  handleUploadSqlFile = event => {
    let that = this
    const selectedFile = event.target.files[0]
    let fileSize = (selectedFile.size / 1024 / 1024).toFixed(4)
    if(fileSize >= 2){
      this.setState({
        Err: 'File size exceeds the limitation (2M)!'
      })
      return false
    }
    if(selectedFile.type.includes('text') || selectedFile.type === '' ){
      let reader = new FileReader();
      reader.readAsText(selectedFile, "UTF-8");
      reader.onload = function(evt){
      let sqlStr = evt.target.result;
      that.setState({  
        tmpArticle: sqlStr,
        articlePoster: (sqlStr.split('\n'))[1].includes('http') ? (sqlStr.split('\n'))[1] : ''
      })
    }
    }else if(selectedFile.type.includes('image')){
      let data = new FormData()
      let fileName = selectedFile.name
      data.append('file', selectedFile, (new Date).getTime()+fileName.substr(fileName.lastIndexOf('.')))
      this.props.UploadFile(data)
      this.setState({tmpArticle:'',loading:true})
    }else{
      this.setState({
        Err: 'File format not supported!'
      })
    }
  }

  resetArticle = e =>{
    this.setState({article:''})
  }

  replaceArticle  = e =>{
    if(this.state.tmpArticle !== ''){
      this.setState({article:this.state.tmpArticle ||  this.props.data.article})
    }
  }

  appendArticle = e =>{
    if(this.state.tmpArticle !== ''){
      this.setState({article:this.state.article+'\n'+(this.state.tmpArticle || this.props.data.article)})
    }
    
  }

  addWords = e =>{
    let word = this.state.tmpWord
    if(word){
      this.setState({addWords: [...this.state.addWords, word],tmpWord: ''})
    }
  }

  spyGo = e =>{
    let val = this.state.article || this.state.tmpArticle || this.props.data.article
    if(!val){
      this.setState({Err:'Please upload or paste article in Raw.'})
    }else{
      this.setState({spying: true})
      let title = this.state.articleTitle || this.state.tmpArticle.split('\n')[0] || this.props.data.article.split('\n')[0]
      this.props.filterWords({article: val, loading:false, title: title, poster: this.state.articlePoster || null})
    }
  }

  /*
  <Grid item xs={12}>
  <FormControl className={classes.formControl} fullWidth>
    <InputLabel>Spider Engine</InputLabel>
    <Select
      value={spyEngine}
      onChange={this.handleChange}
      name="spyEngine"
    >
      {spyEngines.map((item, idx) => (
        <MenuItem key={idx} value={item.val}>
          {item.name}
        </MenuItem>
      ))}
    </Select>
    <div style={{padding: '8px 0'}}>
    <TextField
      label="Spider Link"
      onChange={this.handleChange}
      name="spyLink"
      value={spyLink }
      InputLabelProps={{
        shrink: true,
      }}
      fullWidth
      variant="outlined"
    />
    </div>
    <TextField
      label="Spider Result"
      onChange={this.handleChange}
      name="spyResult"
      value={spyResult}
      multiline
      InputLabelProps={{
        shrink: true,
      }}
      fullWidth
      rows={8}
      variant="outlined"
    />
    <div style={{textAlign: 'center'}}>
      <label title="ReplaceArticle">
        <Fab variant="round" size="small" title="Upload" component="span" color="primary" style={{color:'#fff',margin:3,transform: 'rotate(90deg)'}} onClick={this.spyArticle}> 
        <TouchApp/>
        </Fab>
      </label>
    </div>
  </FormControl>
</Grid>
*/
  render() {
    const { classes, data} = this.props
    const article = data.article || ''
    const {loading, success, spying, Err, tmpArticle, articleTitle, articlePoster, spyEngine, spyLink, spyResult} = this.state
    const buttonClassname = classNames({
      [classes.buttonSuccess]: success,
    });
    let articlePosterRet = article !== '' && article.split('\n')[1].includes('http') ?  article.split('\n')[1] : ''
    let tmpPoster = (tmpArticle.split('\n')).length >=2 ? ((tmpArticle.split('\n')[1]).includes('http') ? tmpArticle.split('\n')[1] : ''): ''
    return (
      <div className="col-md-12 m-auto">
       <AppBar position="static" className={classes.appBar}>
            <Toolbar style={{minHeight:'56px'}}>
            <Typography variant="h6" style={{width: '100%',textAlign:'center',color:'#fff'}}>
                {'Creation'}
              </Typography>
            </Toolbar>
          </AppBar>
      <div className="card-body" style={{overflowY:'scroll'}}>
      <Grid container spacing={16} style={{width: '100%'}} justify="center">
          <Grid item xs={12}>
              {Err !== '' && <p style={{width: '100%',textAlign:'center',color:'#d85700'}}>{Err}</p>}
              <FormControl
                className={classes.formControl}
                fullWidth
              >
                {loading && article.length ===0 && <div className={classes.wrapper}>
                <Fab color="primary" className={buttonClassname} component="span">
                  {article.length > 0 ? <CheckIcon /> : <FindInPage />}
                </Fab>
                {loading && <CircularProgress size={68} className={classes.fabProgress} />}
                </div>
                }
               <TextField
                  label="Raw"
                  onChange={this.handleChange}
                  name="tmpArticle"
                  value={tmpArticle || article || ''}
                  multiline
                  InputLabelProps={{
                    shrink: true,
                  }}
                  fullWidth
                  rows={5}
                  variant="outlined"
                />
              </FormControl>
              <FormControl className={classes.formControl} fullWidth>
              <div style={{textAlign: 'center'}}>
                <input
                  style={{display: 'none'}}
                  name="uploadRaddSqlFile"
                  id="uploadRaddSqlFile"
                  onChange={this.handleUploadSqlFile}
                  type="file"
                />
                <label htmlFor="uploadRaddSqlFile">
                <Fab variant="round" size="small" title="Upload" component="span" color="primary" style={{color:'#fff',margin:3}}> 
                    <CloudUploadOutlined/>
                </Fab>
                </label>
                <label title="ReplaceArticle">
                  <Fab variant="round" size="small" title="Upload" component="span" color="primary" style={{color:'#fff',margin:3,transform: 'rotate(90deg)'}} onClick={this.replaceArticle}> 
                      <PlayArrow/>
                  </Fab>
                </label>
                <label title="Append">
                  <Fab variant="round" size="small" title="Upload" component="span" color="primary" style={{color:'#fff',margin:3,transform: 'rotate(90deg)'}} onClick={this.appendArticle}> 
                      <FastForward/>
                  </Fab>
                </label>
                <label>
                <Fab variant="round" size="small" title="Reset" component="span" color="primary" style={{color:'#fff',margin:3}} onClick={this.resetArticle}> 
                      <Autorenew/>
                </Fab>
                </label>
                <label onClick={this.spyGo}>
                <Fab variant="round" size="small" component="span" color="primary" style={{color:'#fff',margin:3}}> 
                    <TouchApp/>
                </Fab>
                </label>
              </div>
              {( data.id || testMode) && <div style={{padding: '8px 0'}}>
                <Button 
                  variant="outlined"
                  className={classes.goArticleBtn}
                  fullWidth
                  component={props => <NavLink to={"/article?id="+data.id} {...props} />}>
                  <LocalLibrary className={classes.leftIcon} />
                  View Article</Button>
              </div>}
              {( article || tmpArticle || testMode) && <div style={{padding: '8px 0'}}>
              <TextField
                label="Article Title"
                onChange={this.handleChange}
                name="articleTitle"
                value={articleTitle || tmpArticle.split('\n')[0] || article.split('\n')[0]}
                InputLabelProps={{
                  shrink: true,
                }}
                fullWidth
                variant="outlined"
              />
              </div>}
              {( article || tmpArticle || testMode) && <div style={{padding: '4px 0px 12px 0px'}}>
              <TextField
                label="Article Poster"
                onChange={this.handleChange}
                name="articlePoster"
                value={articlePoster || articlePosterRet || tmpPoster}
                InputLabelProps={{
                  shrink: true,
                }}
                fullWidth
                variant="outlined"
              />
              </div>}
              <TextField
                label="Article"
                onChange={this.handleChange}
                name="article"
                value={this.state.article}
                multiline
                InputLabelProps={{
                  shrink: true,
                }}
                fullWidth
                rows={8}
                variant="outlined"
              />
              {spying && !data.id && <div className={classes.wrapper} style={{top:'56%'}}>
              <Fab color="primary" className={buttonClassname} component="span">
                {article.length > 0 ? <CheckIcon /> : <Memory />}
              </Fab>
              {spying && !data.id && <CircularProgress size={68} className={classes.fabProgress} />}
              </div>
              }
            </FormControl>
            </Grid>
          </Grid>
      </div>
    </div>
    )
  }
}

Creation.propTypes = {
  classes: PropTypes.object,
  postArticle: PropTypes.func.isRequired,
  UploadFile:PropTypes.func.isRequired,
  filterWords: PropTypes.func.isRequired,
  data: PropTypes.object,
}

Creation.defaultProps = {
  data: {},
}

function mapStateToProps(state) {
  return {
    isAuthenticated: state.auth.isAuthenticated,
    data: state.utils.data
  }
}

const CreationPage = connect(mapStateToProps,{postArticle, UploadFile, filterWords})(Creation)

export default withStyles(styles, { withTheme: true })(CreationPage)
