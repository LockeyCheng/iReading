import React from 'react';
import PropTypes from 'prop-types';
import { connect } from "react-redux";
import classNames from 'classnames'
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import IconButton from '@material-ui/core/IconButton';
import Typography from '@material-ui/core/Typography';
import InputBase from '@material-ui/core/InputBase';
import { fade } from '@material-ui/core/styles/colorManipulator';
import { withStyles } from '@material-ui/core/styles';
import SearchIcon from '@material-ui/icons/Search';
import AccountCircle from '@material-ui/icons/AccountCircle'
import Button from '@material-ui/core/Button'
import Dialog from '@material-ui/core/Dialog';
import Slide from '@material-ui/core/Slide';
import ArrowBackIos from '@material-ui/icons/ArrowBackIos'
import SwipeableDrawer from '@material-ui/core/SwipeableDrawer';
import { loginOpen, login, register, modifyUser, displayMsg, getUserInfo, loadArtHisAct, getOrg, searchAct} from "../actions";
import { NavLink } from 'react-router-dom'
import CancelOutlined from '@material-ui/icons/CancelOutlined'
import Clear from '@material-ui/icons/Clear'
import Draggable from 'react-draggable';
import BottomNavigationAction from '@material-ui/core/BottomNavigationAction';
import HomeRounded from '@material-ui/icons/HomeRounded'
import Speaker from '@material-ui/icons/Speaker'
import WatchLater from '@material-ui/icons/WatchLater'
import Help from '@material-ui/icons/Help'
import Reply from '@material-ui/icons/Reply'
import Subscriptions from '@material-ui/icons/Subscriptions'
import ColorLens from '@material-ui/icons/ColorLens'
import BubbleChart from '@material-ui/icons/BubbleChart'
import Camera from '@material-ui/icons/Camera'
import BlurOn from '@material-ui/icons/BlurOn'
import Flare from '@material-ui/icons/Flare'
import cookie from 'react-cookies'
import Autorenew from '@material-ui/icons/Autorenew'
import Card from '@material-ui/core/Card';
import CardHeader from '@material-ui/core/CardHeader';
import CardMedia from '@material-ui/core/CardMedia';
import CardContent from '@material-ui/core/CardContent';
import CardActions from '@material-ui/core/CardActions';

import Collapse from '@material-ui/core/Collapse';

import { red } from '@material-ui/core/colors';
import FavoriteIcon from '@material-ui/icons/Favorite';
import ShareIcon from '@material-ui/icons/Share';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import ExpandLessIcon from '@material-ui/icons/ExpandLess';



import Avatar from '@material-ui/core/Avatar';
import PersonPin from '@material-ui/icons/PersonPin'
import FormControl from '@material-ui/core/FormControl'
import FormHelperText from '@material-ui/core/FormHelperText'
import InputLabel from '@material-ui/core/InputLabel'
import VisibilityOff from '@material-ui/icons/VisibilityOff'
import Visibility from '@material-ui/icons/Visibility'
import Input from '@material-ui/core/Input'
import { Grid, Paper, Grow } from '@material-ui/core'
import Checkbox from '@material-ui/core/Checkbox';
import FormGroup from '@material-ui/core/FormGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Favorite from '@material-ui/icons/Favorite';
import FavoriteBorder from '@material-ui/icons/FavoriteBorder';
import NavigateNext from '@material-ui/icons/NavigateNext';
import Divider from '@material-ui/core/Divider'
import Title from '../components/LoadingTitle'

const HomeLink = props => <NavLink to="/home" {...props} />
const DiscoveryLink = props => <NavLink to="/discovery" {...props} />
const ReviewLink = props => <NavLink to="/review" {...props} />
const MediaLink  = props => <NavLink to="/media" {...props} />
const CreationLink = props => <NavLink to="/creation" {...props} />
const HisArtsLink = props => <NavLink to="/art_his" {...props} />
const OrgLink = props => <NavLink to="/org_ctrl" {...props} />

function Transition(props) {
  return <Slide direction="up" {...props} />;
}

function TransitionRight(props) {
  return <Slide direction="right" {...props} />;
}

const styles = theme => ({
  root: {
    width: '100%',
  },
  headcard: {
    maxWidth: '100%',
    overflow: 'scroll',
    boxShadow: 'none',
    paddingBottom: 23
  },
  headmedia: {
    height: 179,
    paddingTop: '42%',
    position:'absolute',
    width: '100%',
    opacity: 0.98,
  },
  headexpand: {
    transform: 'rotate(0deg)',
    marginLeft: 'auto',
    transition: theme.transitions.create('transform', {
      duration: theme.transitions.duration.shortest,
    }),
  },
  headexpandOpen: {
    transform: 'rotate(180deg)',
  },
  headavatar: {
    backgroundColor: '#ff702c',
    color: '#fff',
  },
  appBar:{
    background: '#4c3c67',
  },
  grow: {
    flexGrow: 1,
  },
  backBtn: {
    marginLeft: -16,
  },
  title: {
    display: 'none',
    [theme.breakpoints.up('sm')]: {
      display: 'block',
    },
  },
  search: {
    position: 'relative',
    borderRadius: '23px',
    backgroundColor: fade(theme.palette.common.white, 0.15),
    '&:hover': {
      backgroundColor: fade(theme.palette.common.white, 0.45),
    },
    marginLeft: 0,
    width: '86%',
    [theme.breakpoints.up('sm')]: {
      marginLeft: theme.spacing.unit,
      width: 'auto',
    },
  },
  searchFabBtn: {
    backgroundColor: 'transparent',
    minWidth: 'auto',
    height: 'auto',
    color: '#fff',
    position: 'absolute',
    padding: theme.spacing.unit/2,
    marginTop: theme.spacing.unit/8*11,
    marginLeft: -theme.spacing.unit,
    zIndex: 1,
    right: '1%',
  },
  searchIcon: {
    width: theme.spacing.unit * 9,
    height: '100%',
    position: 'absolute',
    right: 0,
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputInput: {
    paddingTop: theme.spacing.unit,
    paddingRight: theme.spacing.unit,
    paddingLeft: theme.spacing.unit * 3,
    transition: theme.transitions.create('width'),
    borderRadius: '23px',
    width: '100%',
    color:'#fff',
    [theme.breakpoints.up('sm')]: {
      width: 120,
      '&:focus': {
        width: 200,
        border: 'solid 0.5px #d4fff7'
      },
    },
  },
  list: {
    width: 250,
  },
  homeBtn:{
    backgroundColor: 'transparent',
    minWidth: 'auto',
    height: 'auto',
    color: '#5f36a0',
    padding: theme.spacing.unit/2,
  },
  ballOnBtn:{
    backgroundColor: 'transparent',
    minWidth: 'auto',
    height: 'auto',
    color: '#5f36a0',
    padding: theme.spacing.unit/2,
    position: 'absolute',
    left: '43%',
    bottom: 8,
  },
  allInDiv:{
    width: 123,
    height: 123,
  },
  allSlideDiv:{
    borderRadius: 12,
    position: 'fixed',
    top: '50%',
    left: '50%',
    height: '196px',
    width: '205px',
    margin: '-26% 0 0 -27%',
    zIndex: 111,
  },
  wrapper: {
    width: 100 + theme.spacing.unit,
  },
  paper: {
    zIndex: 1,
    position: 'relative',
    margin: theme.spacing.unit
  },
  allInBtnEle:{
    color: '#fff'
  },
  bottomNavAct:{
    color:'#fff !important',
    margin: 1,
    fontWeight: 'bold',
    padding: 18
  },
  homeBtnDiv:{
    display: 'inline-block',
    margin: 3,
    background: 'white',
    opacity: '0.75',
    borderRadius: '50%'
  },
  submitBtn: {
    backgroundColor: '#6dccba',
    color: '#fff'
  },
  paperPlain:{
    background: 'transparent',
    boxShadow: 'none',
    margin: 8,
    padding: 8,
  },
  logoDivLogin:{
    backgroundImage: `url(${logoPath})`,
    minHeight: 136,
    marginTop: -26,
    backgroundSize: '108% 126%',
  },
  headHeader:{
    position: 'absolute',
    top:8,
    color: '#fff',
    width: '96%',
  },
  btnPosLow:{
    position: 'inherit',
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
  egNos:{
    margin: 4,
    color: '#52405f',
    paddingLeft: 4,
    borderRadius: '50%'
  },
  egs:{
    color:'#4b3d52'
  },
  cns:{
    marginLeft: 2,
    color:'#848086'
  },
  egPsDiv:{
    margin :4
  },
  searchArtTitle:{
    color: '#463561',
    fontSize: '1.2em'
  },
  searchArtDiv:{
    margin: 6
  }
});
const interestsAll = ['IT','Economy','Tourism','Sports','Movie','Animation','Music','Game','Politics','Military']
const logoPath = 'static/images/test1.png'
export class SearchAppBar extends React.Component{
  static contextTypes = {
    router: PropTypes.object
  }
  constructor(props,context) {
    super(props, context)
    this.state = {
    dialogOpen: false,
    searchKey: 'consistent',
    openList: false,
    allIn: false,
    username: "",
    email: "",
    password: "",
    password2: "",
    pwdShow: false,
    Err: [],
    opType: '',
    interests: [],
    org: '',
    userId: '',
    userInfo:false,
    moreUfo:false,
    motto: '',
    weg: false,
    wps: false,
    searching: false,
    }
  }

  componentWillMount(){
     if(JSON.stringify(this.props.userInfoRet) === '{}'){
      let userId = localStorage.userId
      if(userId){
        this.setState({
          userId: userId
        })
        this.props.getUserInfo(userId)
      }else{
        this.setState({opType:'login'})
      }
    }
  }

  componentDidUpdate() {
    if(!this.state.userInfo && this.props.userInfoRet.code === 0 && this.state.opType === ''){
      this.setState({ userInfo: this.props.userInfoRet.data });
    }
    if (!this.state.userInfo && this.props.loginRet.code === 0 && !this.state.userId) {
      let userInfo = this.props.loginRet.user_claims
      this.setState({ dialogOpen: false, allIn: false, userId: userInfo.id, userInfo: userInfo, opType:'' });
      this.props.loginOpen(false)
      this.props.displayMsg("ok:用户登陆成功")
    }
    if(this.state.dialogOpen && !this.state.userInfo && this.props.loginRet.code && this.props.loginRet.code !== 0 && !this.state.userId){
      alert("用户名或者密码错误")
      this.props.displayMsg("err:用户名或者密码错误")
    }
    if(!this.state.userInfo && this.props.registerRet.code ===0 && !this.state.userId){
      let userInfo = this.props.registerRet.user_claims
      this.setState({ allIn: false, userId: userInfo.id, userInfo: userInfo });
      this.props.displayMsg("ok:用户注册成功")
    }
  }

  submitAuth = e => {
    e.preventDefault();
    let { opType, username, email, password, password2 } = this.state;
    var re = /^[a-zA-Z0-9_\s]*$/
      if(!re.test(username) || username.length < 4){
        this.setState({
          Err: [...this.state.Err, 'username'],
        })
        return false
      }
      if(password.length < 6){
        this.setState({
          Err: [...this.state.Err, 'password'],
        })
        return false
      }
      if(opType !== 'login' &&  !this.state.userId){
        try{
          let mailParts = email.split('@')
          if(mailParts.length !== 2 || mailParts[0].length < 4 || !['paypal.com','gmail.com', 'yahoo.com','msn.com','hotmail.com','qq.com','163.com','163.net','yeah.com','126.com'].includes(mailParts[1])){
            this.setState({
              Err: [...this.state.Err, 'email'],
            })
            return false
          }
        }catch(e){
          this.setState({
            Err: [...this.state.Err, 'email'],
          })
          return false
        } 
      }
    if(opType === 'login'){
      this.props.login({ username: username, password: this.state.password })
    }else{
      if (password !== password2) {
        this.setState({
          Err: [...this.state.Err, 'password2'],
        })
      } else {
        let org = {}
        org[this.state.org] = true
        const newUser = {
          name:username,
          username,
          password,
          email,
          org
        };
        this.props.register(newUser);
      }
    }
  };
  
  onChange = e => {this.setState({ [e.target.name]: e.target.value, Err: this.state.Err.filter(c => c !== e.target.name) })};

  handlePwdShow = e => {
    this.setState({
      pwdShow: !this.state.pwdShow,
    })
  }

  handleOpType = e =>{
    this.setState({ opType: this.state.opType === 'login'? 'register' :'login' });
  }

  handleCheckInterest = event => {
    let interest = event.target.name
    if(this.state.interests.includes(interest)){
      this.setState({
        interests: this.state.interests.filter(c => c !== interest),
      })
    }else{
      this.setState({
        interests: [...this.state.interests, interest],
      })
    }
  }

  hideLogRegUser  = e =>{
    let orgs = this.props.registerRet.user_claims.org
    orgs[this.state.org] = true
    let interests = this.state.interests
    let userId = this.props.registerRet.user_claims.id
    let data={
      org: orgs,
      motto: this.state.motto,
      interests: interests,
      id: this.props.registerRet.user_claims.id,
      desc: this.state.shortintro,
    }
    if(this.state.org !== '' || interests.length >0){
      this.setState({opType: ''})
      this.props.modifyUser(data)
    }
    this.setState({ dialogOpen: false, allIn: false, userId: userId });
  }

  handleClickOpen = name => e => {
    this.setState({ dialogOpen: name, allIn: false });
  };

  handleClose = e => {
    this.setState({ dialogOpen: false, searchKey:'' });
  };

  changeOpenList = name => e => {
    if(this.state.openList === name){
      this.setState({openList: false})
    }else{
      this.setState({openList: name})
    }
    
  }

  handleOpenAll = e =>{
    this.setState({allIn: !this.state.allIn})
  }

  closeGesture = e =>{
    this.setState({allIn: false})
  }

  closeLogin = () =>{
    this.props.loginOpen(false)
    this.setState({dialogOpen:false})
  }

  handleRefresh=()=>{
    location.reload(true)
  }

  logout = () =>{
    localStorage.userId = ''
    this.props.login({})
    this.setState({
      userId: '',
      userInfo: false,
      opType: 'login'
    })
  }

  loadArtHis = () =>{
    this.setState({dialogOpen: false})
    if(!this.state.userId){
      return false
    }else{
      this.props.loadArtHisAct(this.state.userId)
    }
  }

  validateOrg = ()=>{
    if(this.state.org.length >2){
      this.props.getOrg(this.state.org)
    }
  }

  searchGo = () =>{
    let searchStr = this.state.searchKey
    if(searchStr.length > 1){
      let data = {
        q:searchStr
      }
      this.setState({searching:true})
      this.props.searchAct(data)
    }
  }

  playAudio = e => {
    var word = this.state.searchKey
    var youdaoWordAudio = 'https://dict.youdao.com/dictvoice?audio='+word+'&type=1'
    var x = document.createElement("AUDIO");
    x.setAttribute("src", youdaoWordAudio);
    x.setAttribute("autoplay", "autoplay");
    document.getElementById('audioArea').innerHTML=x
  }

  handleFT = name => e =>{
    this.setState({
      [name] : !this.state[name]
    })
  }

  render() {
    let { classes, loginRet, registerRet, needLogin, getOrgRet, searchRet} = this.props
    let { allIn, username, email, password, password2, pwdShow, Err, opType, interests, org, searchKey, dialogOpen, userId, moreUfo, motto, shortintro, userInfo, weg, wps, searching } =this.state
    let url = window.location.href
    let link = url.substr(url.indexOf('#')+2)
    let extraIn = registerRet && registerRet.code === 0 ? true :false
    let wordDict = searchRet.data ? (searchRet.data.wresult ? searchRet.data.wresult.details : false) : false
    let wpss = (wordDict && wordDict.wp) ? Object.keys(wordDict.wp) : false
    let searchArts = searchRet.data ? searchRet.data.arts : false
    let searchPhrase = searchRet.data? (searchRet.data.presult ? searchRet.data.presult.details : false) : false

    console.dir(searchArts)
    return (
      <div>
        <Draggable bounds="body">
          <div style={{position:'fixed',width: '100%', textAlign:'center',zIndex: 100,bottom: 2}}>
          {link !== 'home' && <div className={classes.homeBtnDiv}>
              <Button variant="extendedFab" className={classes.homeBtn} component={HomeLink}>
                <Reply/>
              </Button>
            </div>
            }
             <div className={classes.homeBtnDiv}>
              <Button variant="extendedFab" className={classes.homeBtn} component='span' onClick={this.handleClickOpen('search')}>
                <SearchIcon/>
              </Button>
            </div>
            {!allIn &&<div className={classes.homeBtnDiv}>
              <Button variant="extendedFab" className={classes.homeBtn} component="span" onClick={this.handleOpenAll}>
                <Flare/>
              </Button>
            </div>}
            {allIn &&<div className={classes.homeBtnDiv}>
              <Button variant="extendedFab" className={classes.homeBtn} component="span" onClick={this.handleOpenAll}>
                <Clear/>
              </Button>
            </div>}
            <div className={classes.homeBtnDiv}>
              <Button variant="extendedFab" className={classes.homeBtn} component="span" onClick={this.handleClickOpen('logRegUser')}>
                <PersonPin/>
              </Button>
            </div>
          </div>
        </Draggable>

        <Dialog
          fullScreen
          open={needLogin || dialogOpen === 'logRegUser'}
          onClose={this.handleClose}
          TransitionComponent={TransitionRight}
        >
        {(!userInfo || opType === "register" || opType === "login") && <div className={classes.paperPlain}>
        {registerRet.code !== 0 && !userInfo && <div className={classes.logoDivLogin}></div>}
            {(registerRet.code !== 0 && loginRet.code !== 0) && <div style={{marginTop: 36}}>
                <FormControl margin="normal" fullWidth error={Err.includes('username')}>
                  <InputLabel htmlFor="username">用户名</InputLabel>
                  <Input
                    name="username"
                    value={username}
                    onChange={this.onChange}
                    autoFocus
                  />
                  {Err.includes('username') && <FormHelperText>Invalid Username[无效用户名]</FormHelperText>}
                </FormControl>

                {opType === "register" && <FormControl margin="normal" fullWidth error={Err.includes('email')}>
                  <InputLabel htmlFor="email">电子邮件</InputLabel>
                  <Input
                    name="email"
                    value={email}
                    onChange={this.onChange}
                  />
                  {Err.includes('email') && <FormHelperText>Invalid Email Address[无效邮箱地址]</FormHelperText>}
                </FormControl>}

                {opType === 'register' && <FormControl margin="normal" fullWidth error={Boolean(getOrgRet.code && getOrgRet.code !== 0)}>
                    <InputLabel htmlFor="password">组织归属（eg：PayPal)</InputLabel>
                    <Input
                      name="org"
                      value={org}
                      onChange={this.onChange}
                      onBlur={this.validateOrg}
                    />
                    {Boolean(getOrgRet.code && getOrgRet.code !== 0) && <FormHelperText>无效组织名或此组织未对外开放申请加入</FormHelperText>}
                  </FormControl>}

                <FormControl margin="normal" fullWidth error={Err.includes('password')}>
                  <InputLabel htmlFor="password">密码</InputLabel>
                  <Input
                    name="password"
                    type={pwdShow ? 'text' : 'password'}
                    value={password}
                    onChange={this.onChange}
                  />
                  <span
                    style={{ position: 'absolute', marginTop: 16, right: 0 }}
                    onClick={this.handlePwdShow}
                  >
                    {pwdShow ? <VisibilityOff /> : <Visibility />}
                  </span>
                  {Err.includes('password') && <FormHelperText>Invalid Format[无效密码格式]</FormHelperText>}
                </FormControl>

                {opType === "register" && <FormControl margin="normal" fullWidth error={Err.includes('password2')}>
                  <InputLabel htmlFor="password2">确认密码</InputLabel>
                  <Input
                    name="password2"
                    type={pwdShow ? 'text' : 'password'}
                    value={password2}
                    onChange={this.onChange}
                  />
                  {Err.includes('password2') && <FormHelperText>Password Not Match[密码不匹配]</FormHelperText>}
                </FormControl>
                }

              <Button
                fullWidth
                component='span'
                className={classes.submitBtn}
                disabled={Err.includes('username') || Err.includes('password') || !username || !password}
                onClick={this.submitAuth}
                >
                 {opType === "register" ? '注册账号':'登陆易读'}
              </Button>
              <p style={{marginTop:16,textAlign:'center'}}>
              <Button
                size="small"
                style={{color:'#a99898',borderBottom:'solid 1px gray',fontSize: '0.65em'}}
                component='span'
                onClick={this.closeLogin}
                >回首页
              </Button>
              <Button
                size="small"
                style={{color:'#a99898',borderBottom:'solid 1px gray',fontSize: '0.65em'}}
                component='span'
                onClick={this.handleOpType}
                >{opType === "login" ? '去注册' : '去登录'}
              </Button>
              </p>
              </div>
            }
              {( opType === 'register' && registerRet.code === 0) &&<Grow
                in={extraIn}
                style={{ transformOrigin: '10 0 0' }}
                {...(extraIn ? { timeout: 1200 } : {})}
              ><div>
                <Typography variant="body1" style={{color:'#42314a'}} component="h5">完善个人资料（选填）</Typography>
                 <Grid>
                  <FormControl margin="normal" fullWidth>
                    <InputLabel htmlFor="password">个人简介</InputLabel>
                    <Input
                      name="shortintro"
                      value={shortintro}
                      onChange={this.onChange}
                    />
                  </FormControl>
                </Grid>
                 <Grid>
                  <FormControl margin="normal" fullWidth>
                    <InputLabel htmlFor="password">个性签名</InputLabel>
                    <Input
                      name="motto"
                      value={motto}
                      onChange={this.onChange}
                    />
                  </FormControl>
                </Grid>
                <Grid>
                <p style={{padding: '12px 0'}}>
                  兴趣领域:
                </p>
                <FormGroup row>
                  {interestsAll.map((i,idx)=>(
                    <FormControlLabel
                    key={idx}
                    control={<Checkbox icon={<FavoriteBorder />} checkedIcon={<Favorite />} name={i} onChange={this.handleCheckInterest} checked={interests.includes(i)} />}
                    label={i}
                  />
                  ))}
                </FormGroup>
              </Grid>
              <p style={{padding: 8, textAlign: 'center',borderBottom: 'solid 1px #c4a3d8'}}>
                <Button
                size="small"
                component="span"
                onClick={this.hideLogRegUser}
                component={HomeLink}
                >保存，前往首页<NavigateNext/>
              </Button>
              </p>
              </div>
            </Grow>}
                  </div>}
            {userInfo && opType !== "register" && <Card className={classes.headcard}>
            <CardMedia
        className={classes.headmedia}
        image="https://cn.bing.com/th?id=OHR.PuffinSkomer_ZH-CN4039641381_1920x1080.jpg&amp;rf=LaDigue_1920x1080.jpg&amp;pid=hp"
        title="Paella dish"
      />
      <div className={classes.headHeader}>
      <CardHeader
        avatar={
          <Avatar aria-label="Recipe" className={classes.headavatar}>
            {userInfo.username.slice(0,1)}
          </Avatar>
        }
        title={<span style={{fontSize: '1.3em',color:'#fff'}}>{userInfo.username}</span>}
        subheader={<span style={{fontSize: '1.1em',color:'#fff'}}>{userInfo.email}</span>}
      />
      <div style={{paddingLeft: '8%',marginTop: -8}}>
      <p><i className='fa fa-star'></i><i className='fa fa-star'></i><i className='fa fa-star'></i><i className='fa fa-star'></i><i className='fa fa-star-o'></i></p>
      <Divider style={{margin: 4, background:'#e8e8e8'}}/>
      {userInfo.motto && <p>{userInfo.motto}</p>}
      {!userInfo.motto && <div>
        <p>What seems like an end is very often just a bend.</p>
        <p> 似尽头实为转折</p>
      </div>}
      </div>
      </div>
      <CardContent style={{marginTop: 180}}>
      <Typography variant="body1" color="secondary" component="h5">个人简介</Typography>
        <Typography variant="body2" color="textSecondary" component="p">
        {userInfo.desc ? userInfo.desc : '每一个人都应该至少能用一句话来展现自己，这关乎到一个自我认知的问题。'}
        </Typography>
        <Divider style={{margin: 4, background:'#e8e8e8'}}/>
        <Typography variant="body2" color="textSecondary" component="p">
        <IconButton className={classes.btnPosLow}>
          <FavoriteIcon />
        </IconButton>
        <IconButton className={classes.btnPosLow}>
          <ShareIcon />
        </IconButton>
        <IconButton onClick={this.handleFT('moreUfo')} className={classes.btnPosLow}>
          {moreUfo ? <ExpandLessIcon/> : <ExpandMoreIcon/>}
        </IconButton>
          </Typography>
        <Divider style={{margin: 4, background:'#e8e8e8'}}/>
      </CardContent>
      <Collapse in={moreUfo} timeout="auto" unmountOnExit>
        <CardContent>
          <Typography paragraph>
          <Button
                variant="outlined"
                fullWidth
                component={HisArtsLink}
                onClick={this.loadArtHis}
                >
                 阅读历史记录
          </Button>
          </Typography>
          <Typography paragraph>
          <Button
                variant="outlined"
                fullWidth
                onClick={this.closeLogin}
                component={OrgLink}
                >创组织
          </Button>
          </Typography>
          <Divider style={{margin: 4, background:'#e8e8e8'}}/>
          <Typography paragraph>Method:</Typography>
          <Typography paragraph>
            Heat 1/2 cup of the broth in a pot until simmering, add saffron and set aside for 10
            minutes.
          </Typography>
          <Typography paragraph>
            Heat oil in a (14- to 16-inch) paella pan or a large, deep skillet over medium-high
            heat. Add chicken, shrimp and chorizo, and cook, stirring occasionally until lightly
            browned, 6 to 8 minutes. Transfer shrimp to a large plate and set aside, leaving chicken
            and chorizo in the pan. Add pimentón, bay leaves, garlic, tomatoes, onion, salt and
            pepper, and cook, stirring often until thickened and fragrant, about 10 minutes. Add
            saffron broth and remaining 4 1/2 cups chicken broth; bring to a boil.
          </Typography>
        </CardContent>
      </Collapse>
    </Card>}
          {userInfo && <div className="sidebar-footer">
            <a onClick={this.closeLogin} style={{minWidth:0,color:'#e6e6e6'}}><i className="fa fa-reply sidebar-footer-fa"></i></a>
            <a style={{minWidth:0,color:'#e6e6e6'}}><i className="fa fa-bell sidebar-footer-fa"></i><span className="label label-warning notification">3</span></a>
            <a style={{minWidth:0,color:'#e6e6e6'}}><i className="fa fa-gear sidebar-footer-fa"></i><span className="label label-success notification">7</span></a>
            <a onClick={this.logout} style={{minWidth:0,color:'#e6e6e6'}}><i className="fa fa-power-off sidebar-footer-fa"></i></a>
          </div>}
        </Dialog>

        <Dialog
          fullScreen
          open={dialogOpen === 'search'}
          onClose={this.handleClose}
          TransitionComponent={Transition}
        >
        <AppBar position="static" className={classes.appBar}>
        <Toolbar>
          <IconButton className={classes.backBtn} onClick={this.handleClose} color="inherit">
          <Clear/>
          </IconButton>
          <div className={classes.search}>
            <InputBase
              autoFocus
              name="searchKey"
              placeholder="Search…"
              value={searchKey}
              onChange={this.onChange}
              classes={{
                root: classes.inputRoot,
                input: classes.inputInput,
              }}
            />
          </div>
          <SearchIcon onClick={this.searchGo} style={{margin: 8, fontSize: '2em'}}/>
        </Toolbar>
        </AppBar>
        {searchRet.data && <div>
          {(wordDict || searchPhrase) && <div style={{margin: 8,padding: 8,border:'solid 1px #e4e4e4'}}>
          <Typography paragraph><span style={{color:'#fb5f24'}}>{searchKey}</span> <span style={{color:'#582e6d'}}>- 易读词典</span></Typography>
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
            <Divider style={{marginBottom: '8px',backgroundColor:'#efefef'}}/>
            {wordDict && wordDict.ex && <div className={classes.wordsItemDiv}>
            {wordDict.ex.map((i,idx)=>(
              <p key={idx} className={classes.wordsLookItem}>{i}</p>
            ))}
            {wordDict.eg2.length > 0 && <div>
              <Divider style={{marginBottom: '8px',backgroundColor:'#efefef'}}/>
              <IconButton onClick={this.handleFT('weg')} className={classes.btnPosLow} style={{fontSize: 13}}>例句[{wordDict.eg2.length}]
                {weg ? <ExpandLessIcon/> : <ExpandMoreIcon/>}
              </IconButton>
              {weg && wordDict.eg2 && <div style={{textIndent: 8}}>
                {wordDict.eg2.map((eg,idx)=>(
                  <div key={idx} className={classes.egPsDiv}>
                    <p className={classes.egs}><span className={classes.egNos}>{idx+1}. </span>{eg[0].includes('<b>') ? eg[0].replace('<b>',' [').replace('</b>',']') : eg[0]}</p>
                    <p className={classes.cns}>{eg[1]}</p>
                  </div>
                ))}
              </div>}
            </div>}

            {wpss.length > 0 && <div>
              <Divider style={{marginBottom: '8px',backgroundColor:'#efefef'}}/>
              <IconButton onClick={this.handleFT('wps')} className={classes.btnPosLow} style={{fontSize: 13}}>短语[{wpss.length}]
                {wps ? <ExpandLessIcon/> : <ExpandMoreIcon/>}
              </IconButton>
                {wps && wpss.map((k,idx)=>(
                    <div key={idx} className={classes.egPsDiv}>
                    <p className={classes.egs}><span className={classes.egNos}>{idx+1}. </span>{k}</p>
                    <p className={classes.cns}>{wordDict.wp[k]}</p>
                  </div>
                ))}
            </div>}
            </div>}
            {searchPhrase && <div className={classes.wordsItemDiv}>
              {searchPhrase.ex && searchPhrase.ex.map((i,idx)=>(
                <p key={idx} className={classes.wordsLookItem}>{i}</p>
              ))}
              {searchPhrase.eg2.length > 0 && <div>
                <Divider style={{marginBottom: '8px',backgroundColor:'#efefef'}}/>
                <IconButton onClick={this.handleFT('weg')} className={classes.btnPosLow} style={{fontSize: 13}}>例句[{searchPhrase.eg2.length}]
                  {weg ? <ExpandLessIcon/> : <ExpandMoreIcon/>}
                </IconButton>
                {weg && searchPhrase.eg2 && <div style={{textIndent: 8}}>
                  {searchPhrase.eg2.map((eg,idx)=>(
                    <div key={idx} className={classes.egPsDiv}>
                      <p className={classes.egs}><span className={classes.egNos}>{idx+1}. </span>{eg[0].includes('<b>') ? eg[0].replace('<b>',' [').replace('</b>',']') : eg[0]}</p>
                      <p className={classes.cns}>{eg[1]}</p>
                    </div>
                  ))}
                </div>}
              </div>}
            </div>}
          </div>}
          {searchArts && <div style={{margin: 8,padding: 8,border:'solid 1px #e4e4e4'}}>
          {searchArts.map((art,idx)=>(
            <div key={idx} className={classes.searchArtDiv}>
              <Typography className={classes.searchArtTitle} onClick={this.closeLogin} component={props => <NavLink to={`/article?id=${art.id}`} {...props} />} ><span className={classes.egNos}>{idx+1}. </span>{art.title}</Typography>
              <p>{(new Date(art.createTime)).toLocaleString()}</p>
            </div>
          ))}
          </div>}
          {!wordDict && !wpss && !searchArts && !searchPhrase && <Typography style={{color:'#fb5f24',padding:16,textAlign:'center'}}>搜索无果，请重新输入关键字</Typography>}
        </div>}
        {searching && !searchRet.data && <Title loading={true}>搜索中，请稍等。。。</Title>}
        
      </Dialog>
        <Draggable bounds="body">
        <Slide direction="down" in={allIn} mountOnEnter unmountOnExit className={classes.allSlideDiv}>
        <Paper elevation={4} className={classes.paper} style={{background: 'transparent'}}>
        <div style={{width: '100%', height: '100%', background: '#000000', position: 'absolute', opacity: 0.8,borderRadius: 13}}></div>
        <div style={{width: '100%', height: '100%', paddingTop: 8}}>
          <Grow
              in={allIn}
              style={{ transformOrigin: '0 0 0' }}
              {...(allIn ? { timeout: 100 } : {})}
            >
              <BottomNavigationAction  selected className={classes.bottomNavAct} component={HomeLink} label={'首页'} icon={<HomeRounded/>} onClick={this.closeGesture}/>
            </Grow>
            <Grow
              in={allIn}
              style={{ transformOrigin: '0 0 0' }}
              {...(allIn ? { timeout: 300 } : {})}
            >
              <BottomNavigationAction  selected className={classes.bottomNavAct} component={DiscoveryLink} label={'发现'} icon={<Camera/>} onClick={this.closeGesture}/>
            </Grow>
            <Grow
              in={allIn}
              style={{ transformOrigin: '0 0 0' }}
              {...(allIn ? { timeout: 600 } : {})}
            >
              <BottomNavigationAction  selected className={classes.bottomNavAct} component={CreationLink} label={'创作'} icon={<ColorLens/>} onClick={this.closeGesture}/>
            </Grow>
            <Grow
              in={allIn}
              style={{ transformOrigin: '0 0 0' }}
              {...(allIn ? { timeout: 300 } : {})}
            >
              <BottomNavigationAction  selected className={classes.bottomNavAct} component='span' label={'直播'} icon={<Subscriptions/>} onClick={this.closeGesture}/>
            </Grow>
            <Grow
              in={allIn}
              style={{ transformOrigin: '0 0 0' }}
              {...(allIn ? { timeout: 2000 } : {})}
            >
              <BottomNavigationAction  selected className={classes.bottomNavAct} component='span' label={'刷新'} icon={<Autorenew/>} onClick={this.handleRefresh}/>
            </Grow>
            <Grow
              in={allIn}
              style={{ transformOrigin: '0 0 0' }}
              {...(allIn ? { timeout: 1000 } : {})}
            >
              <BottomNavigationAction  selected className={classes.bottomNavAct} component='span' label={'来玩'} icon={<BubbleChart/>} onClick={this.closeGesture}/>
            </Grow>
            <Grow
              in={allIn}
              style={{ transformOrigin: '0 0 0' }}
              {...(allIn ? { timeout: 600 } : {})}
            >
              <BottomNavigationAction  selected className={classes.bottomNavAct} component={ReviewLink} label={'复习'} icon={<WatchLater/>} onClick={this.closeGesture}/>
            </Grow>
            <Grow
              in={allIn}
              style={{ transformOrigin: '0 0 0' }}
              {...(allIn ? { timeout: 1000 } : {})}
            >
              <BottomNavigationAction  selected className={classes.bottomNavAct} component='span' label={'帮助'} icon={<Help/>} onClick={this.closeGesture}/>
            </Grow>
            <Grow
              in={allIn}
              style={{ transformOrigin: '0 0 0' }}
              {...(allIn ? { timeout: 1500 } : {})}
            >
              <BottomNavigationAction  selected className={classes.bottomNavAct} label={'关于'} component='span' icon={<Speaker/>}/>
            </Grow>
        </div>
          </Paper>
        </Slide>
        </Draggable>
      </div>
    );
  }
}

SearchAppBar.propTypes = {
  classes: PropTypes.object,
  history: PropTypes.object,
  loginOpen: PropTypes.func,
  needLogin: PropTypes.bool,
  login: PropTypes.func.isRequired,
  register: PropTypes.func.isRequired,
  location: PropTypes.object,
  loginRet: PropTypes.object,
  registerRet: PropTypes.object,
  modUserRet: PropTypes.object,
  modifyUser: PropTypes.func.isRequired,
  displayMsg: PropTypes.func.isRequired,
  getUserInfo: PropTypes.func.isRequired,
  loadArtHisAct: PropTypes.func.isRequired,
  searchAct: PropTypes.func.isRequired,
  getOrg: PropTypes.func.isRequired,
  userInfoRet: PropTypes.object,
  getArtHisRet: PropTypes.object,
  getOrgRet: PropTypes.object,
  searchRet: PropTypes.object,
}

SearchAppBar.defaultProps = {
  data: {},
  needLogin: false,
  loginRet: {},
  registerRet: {},
  modUserRet: {},
  userInfoRet:{},
  getArtHisRet:{},
  getOrgRet:{},
  searchRet:{},

}

function mapStateToProps(state) {
  return {
    needLogin: state.loginstate.openStat,
    loginRet: state.login.loginRet,
    registerRet: state.register.registerRet,
    modUserRet: state.modUser.modUserRet,
    userInfoRet: state.userInfo.userInfoRet,
    getArtHisRet: state.loadAryHis.loadAryHis,
    getOrgRet: state.getOrg.getOrgRet,
    searchRet: state.search.searchRet,
  }
}

const Header = connect(mapStateToProps,{loginOpen, login, register, modifyUser, displayMsg, getUserInfo, loadArtHisAct, getOrg, searchAct})(SearchAppBar)

export default withStyles(styles, { withTheme: true })(Header)