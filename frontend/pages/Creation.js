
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
  ListItemText,
  Input,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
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
import { blue } from '@material-ui/core/colors'
import { submitRaw, imgRecog, getUserInfo, displayMsg } from "../actions";

import cookie from 'react-cookies'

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
  blueA400: {
    color: blue.A400,
    '&$checked': {
      color: blue.A400,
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

const artsrcs=[
  {val:'economist',display_name:'The Economist'},
  {val:'wiki',display_name:'Wikimedia'},
  {val:'other',display_name:'Other'}
]

const allBadges=['IT', 'Edu', 'Art', 'Economy','Sports','Tourism','Others']
class Creation extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      tmpArticle: '',
      desc: '',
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
      Err: [],
      Tips: '',
      pushOrg: false,
      pubMod: true,
      source: 'economist',
      badges: ['Economy'],
    }
  }

  componentDidMount(){
    if(JSON.stringify(this.props.userInfoRet) === '{}'){
      let credentials = cookie.load('credentials')
      if(credentials && credentials.id){
        this.props.getUserInfo(credentials.id)      
      }
    }else{
      let userScore = this.props.userInfoRet.data ? this.props.userInfoRet.data.scores : 0;
      if(userScore < 20){
        this.props.displayMsg("err:您当前等级暂无创作权限，请多读文章增加积分或者进行测评定级 !")
      }
    }
  }

  handleChange = e => {
    let name = e.target.name
    let val = e.target.value
    this.setState({ [name]: val ,loading: false, spying:false, Err: this.state.Err.filter(c => c !== name)})
  }

  handleUploadArtImg = event => {
    let that = this
    const selectedFile = event.target.files[0]
    let fileSize = (selectedFile.size / 1024 / 1024).toFixed(4)
    if(fileSize >= 2){
      this.setState({
        Tips: 'File size exceeds the limitation (2M)!'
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
      this.props.imgRecog(data)
      this.setState({tmpArticle:'',loading:true})
    }else{
      this.setState({
        Tips: 'File format not supported!'
      })
    }
  }

  resetArticle = e =>{
    this.setState({article:''})
  }

  replaceArticle  = e =>{
    if(this.state.tmpArticle !== ''){
      this.setState({article:this.state.tmpArticle ||  this.props.imgRecogRet.data})
    }
  }

  appendArticle = e =>{
    if(this.state.tmpArticle !== ''){
      this.setState({article:this.state.article+'\n'+(this.state.tmpArticle || this.props.imgRecogRet.data)})
    }
    
  }

  addWords = e =>{
    let word = this.state.tmpWord
    if(word){
      this.setState({addWords: [...this.state.addWords, word],tmpWord: ''})
    }
  }

  spyGo = e =>{
    let username = this.props.userInfoRet ? this.props.userInfoRet.data.username : false;
    let userScore = this.props.userInfoRet ? this.props.userInfoRet.data.scores : 0;
    if(!username || userScore < 20){
      this.props.displayMsg("err:您当前等级暂无创作权限，请多读文章增加积分或者进行测评定级 !")
    }else{
      let source = this.state.source
      if(source === ''){
        this.setState({
          Err: [...this.state.Err, 'source'],
        })
      }
      let badges = this.state.badges
      if(badges.length <1){
        this.setState({
          Err: [...this.state.Err, 'badges'],
        })
        return false
      }
      let val = this.state.article || this.state.tmpArticle || this.props.imgRecogRet.data
      if(!val){
        this.setState({Tips:'Please upload or paste article in Raw.'})
      }else{
        this.setState({spying: true})
        let title = this.state.articleTitle || this.state.tmpArticle.split('\n')[0] || this.props.imgRecogRet.data.split('\n')[0]
        let data={
          content: val.split('\n').slice(1).filter(p=> !p.includes('https://')).join('\n'),
          title: title,
          poster: this.state.articlePoster || this.state.tmpArticle.split('\n')[1],
          source: source,
          badges: badges,
          publisher: this.props.userInfoRet.data.username,
          pushOrg: this.state.pushOrg,
          pubMod: this.state.pubMod,
          desc: this.state.desc
        }
        this.props.submitRaw(data)
      }
    }
  }

  handleChangeDataType = name => event => {
    this.setState({ [name]: event.target.checked })
  }

  handleChangeMulSelect = event => {
    let name = event.target.name
    let arr = event.target.value
    if(arr.length >=4){
      arr = arr.slice(arr.length-3,arr.length)
    }
    this.setState({ [name]: arr })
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
    const { classes, imgRecogRet, postRawArtRet, userInfoRet} = this.props
    let userScore = userInfoRet.data ? userInfoRet.data.scores : 0;
    const article = imgRecogRet.data || ''
    const {loading, success, spying, Err, Tips, tmpArticle, articleTitle, articlePoster, spyEngine, spyLink, spyResult, pushOrg, pubMod, source, badges, desc} = this.state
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
              {Tips !== '' && <p style={{width: '100%',textAlign:'center',color:'#d85700'}}>{Tips}</p>}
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
                  label="初始文章"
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
              {userScore && <div style={{textAlign: 'center'}}>
                <input
                  style={{display: 'none'}}
                  name="uploadRaddSqlFile"
                  id="uploadRaddSqlFile"
                  onChange={this.handleUploadArtImg}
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
              </div>}
              {( postRawArtRet.id || testMode) && <div style={{padding: '8px 0'}}>
                <Button 
                  variant="outlined"
                  className={classes.goArticleBtn}
                  fullWidth
                  component={props => <NavLink to={"/article?id="+postRawArtRet.id} {...props} />}>
                  <LocalLibrary className={classes.leftIcon} />
                  开启此文易读模式</Button>
              </div>}
              {( article || tmpArticle || testMode) && <div style={{padding: '8px 0'}}>
              <TextField
                label="文章标题"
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
                label="文章海报"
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
                label="文章内容"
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
              {this.state.article && <TextField
                style={{marginTop: 8}}
                label="文章摘要"
                onChange={this.handleChange}
                name="desc"
                value={desc}
                multiline
                InputLabelProps={{
                  shrink: true,
                }}
                fullWidth
                rows={2}
                variant="outlined"
              />}
              {spying && !postRawArtRet.id && <div className={classes.wrapper} style={{top:'56%'}}>
              <Fab color="primary" className={buttonClassname} component="span">
                {article.length > 0 ? <CheckIcon /> : <Memory />}
              </Fab>
              {spying && !postRawArtRet.id && <CircularProgress size={68} className={classes.fabProgress} />}
              </div>
              }
            </FormControl>
            <br/>
            <FormControl fullWidth error={Err.includes('badges')} style={{padding: '8px 0'}}>
                <InputLabel shrink htmlFor="select-multiple-checkbox">文章分类（可选3）</InputLabel>
                <Select
                  multiple
                  value={badges}
                  onChange={this.handleChangeMulSelect}
                  input={<Input id="badges-multiple-checkbox" />}
                  renderValue={selected =>
                    selected.join(', ')
                  }
                  inputProps={{
                    name: 'badges',
                    id: 'badges-simple',
                  }}
                >
              {allBadges.length > 0 && (allBadges.map((item, index) => (
                    <MenuItem key={index} value={item}>
                      <Checkbox
                        checked={badges.includes(item)}
                        classes={{
                          root: classes.checkBox,
                          checked: classes.checked,
                        }}
                      />
                      <ListItemText primary={item} />
                    </MenuItem>
                  )))}
            </Select>
          </FormControl>
          <FormControl
            fullWidth
            style={{padding: '8px 0'}}
            error={Err.includes('source')}
          >
            <InputLabel htmlFor="source">文章来源</InputLabel>
            <Select
              value={source}
              onChange={this.handleChange}
              name="source"
            >
              {artsrcs.length > 0 &&
                artsrcs.map(instance => (
                  <MenuItem key={instance.val} value={instance.val}>
                    {instance.display_name}
                  </MenuItem>
              ))}
            </Select>
              {Err.includes('source') && <FormHelperText>{'请选择文章来源.'}</FormHelperText>}
            </FormControl>
            <FormControl fullWidth>
                  <FormControlLabel
                    className={classNames(
                      classes.formControlLabel,
                      classes.blueA400,
                    )}
                    control={
                      <Checkbox
                        checked={pubMod}
                        disabled
                        classes={{
                          root: classes.checkBox,
                          checked: classes.checked,
                        }}
                        onChange={this.handleChangeDataType('pubMod')}
                      />
                    }
                    label="公开文章"
                  />
              </FormControl>
            <FormControl fullWidth style={{marginTop: -16}}>
                  <FormControlLabel
                    className={classNames(
                      classes.formControlLabel,
                      classes.blueA400,
                    )}
                    control={
                      <Checkbox
                        checked={pushOrg}
                        classes={{
                          root: classes.checkBox,
                          checked: classes.checked,
                        }}
                        onChange={this.handleChangeDataType('pushOrg')}
                      />
                    }
                    label="归入组织文集"
                  />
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
  alert: PropTypes.func,
  submitRaw: PropTypes.func.isRequired,
  imgRecog:PropTypes.func.isRequired,
  imgRecogRet: PropTypes.object,
  postRawArtRet: PropTypes.object,
  getUserInfo: PropTypes.func.isRequired,
  userInfoRet: PropTypes.object,
  displayMsg: PropTypes.func.isRequired,
}

Creation.defaultProps = {
  imgRecogRet: {},
  postRawArtRet: {},
  userInfoRet: {}
}

function mapStateToProps(state) {
  return {
    postRawArtRet: state.rawArt.postRawArtRet,
    imgRecogRet: state.imgRecog.imgRecogRet,
    userInfoRet: state.userInfo.userInfoRet,
  }
}

const CreationPage = connect(mapStateToProps,{submitRaw, imgRecog, getUserInfo, displayMsg})(Creation)

export default withStyles(styles, { withTheme: true })(CreationPage)
