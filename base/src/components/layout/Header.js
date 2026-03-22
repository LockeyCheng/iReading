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
import { Link, Redirect } from "react-router-dom";
import AccountCircle from '@material-ui/icons/AccountCircle'
import Button from '@material-ui/core/Button'
import Dialog from '@material-ui/core/Dialog';
import Slide from '@material-ui/core/Slide';
import ArrowBackIos from '@material-ui/icons/ArrowBackIos'
import SwipeableDrawer from '@material-ui/core/SwipeableDrawer';
import { logout } from "../../actions/auth";
import { NavLink } from 'react-router-dom'
import GroupWork from '@material-ui/icons/GroupWork'
import FingerprintRounded from '@material-ui/icons/FingerprintRounded'
import Draggable from 'react-draggable';
import Grow from '@material-ui/core/Grow';
import Paper from '@material-ui/core/Paper'
import BottomNavigationAction from '@material-ui/core/BottomNavigationAction';
import HomeRounded from '@material-ui/icons/HomeRounded'
import Explore from '@material-ui/icons/Explore'
import WatchLater from '@material-ui/icons/WatchLater'
import Help from '@material-ui/icons/Help'
import Whatshot from '@material-ui/icons/Whatshot'
import Subscriptions from '@material-ui/icons/Subscriptions'
import ColorLens from '@material-ui/icons/ColorLens'
import BubbleChart from '@material-ui/icons/BubbleChart'
import Camera from '@material-ui/icons/Camera'
const LoginLink = props => <NavLink to="/login" {...props} />
const HomeLink = props => <NavLink to="/" {...props} />
const DiscoveryLink = props => <NavLink to="/discovery" {...props} />
const ReviewLink = props => <NavLink to="/review" {...props} />
const MediaLink  = props => <NavLink to="/media" {...props} />
const CreationLink = props => <NavLink to="/creation" {...props} />


function Transition(props) {
  return <Slide direction="up" {...props} />;
}

const styles = theme => ({
  root: {
    width: '100%',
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
    width: '100%',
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
  gestureBtn:{
    backgroundColor: 'transparent',
    minWidth: 'auto',
    height: 'auto',
    color: '#5f36a0',
    padding: theme.spacing.unit/2,
    position: 'absolute',
    left: '37%',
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
});

export class SearchAppBar extends React.Component{
  static contextTypes = {
    router: PropTypes.object
  }
  constructor(props,context) {
    super(props, context)
    this.state = {
    openSearch: false,
    searchKey: '',
    left: false,
    openList: false,
    allIn: false
    }
  }

  handleChange = e => {
    let name = e.target.name
    let val = e.target.value
    this.setState({ [name]: val })
  }

  handleClickOpen = () => {
    this.setState({ openSearch: true });
  };

  handleClose = () => {
    this.setState({ openSearch: false, searchKey:'' });
  };

  handleProfileMenuOpen = () => {
    this.setState({
      allIn: false
    })
    if(!this.props.isAuthenticated){
      console.log('not login')
    }else{
      this.setState({
        left: !this.state.left
      })
    }
    
  }

  toggleDrawer = (side, open) => () => {
    this.setState({
      [side]: open,
    });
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

  render() {
    const { classes} = this.props
    const { isAuthenticated, user } = this.props.auth;
    const { openList, allIn } =this.state
    let url = window.location.href
    let link = url.substr(url.lastIndexOf('/')+1)
    if(url.includes('=')){
      link = url.substr(url.lastIndexOf('=')+1)
    }
    let searchBtn = link.length ===0  ? true:false
    link = link.length ===0 ? 'Home' : link
    let nav = link.charAt(0).toUpperCase() + link.substr(1).toLowerCase()
    
    const {openSearch, searchKey} = this.state
    console.log(url,link,nav,searchBtn)
    return (
      <div>
        {link === 'Home' &&
          <div className={classes.search} style={{ position: 'absolute',zIndex: 12,marginTop: 12,width: '68%',marginLeft: '17%'}}>
            <div className={classes.searchIcon}>
              <SearchIcon style={{color:'#56b7b5'}}/>
            </div>
            <InputBase
              placeholder="Search here…"
              onClick={this.handleClickOpen}
              value={searchKey}
              classes={{
                root: classes.inputRoot,
                input: classes.inputInput,
              }}
            />
          </div>}
        <Draggable bounds="body">
          <div style={{position:'fixed',zIndex: 100,bottom: 0,left: '46%',}}>
        <Button variant="extendedFab" className={classes.gestureBtn} component="span" style={{background:'#a1fff1',opacity:0.5}}>
            <FingerprintRounded/>
          </Button> 
          <Button variant="extendedFab" className={classes.gestureBtn} component="span" onClick={this.handleOpenAll}>
            <FingerprintRounded/>
          </Button> 
          </div>
        </Draggable>
        <Dialog
          fullScreen
          open={openSearch}
          onClose={this.handleClose}
          TransitionComponent={Transition}
        >
        <AppBar position="static" className={classes.appBar}>
        <Toolbar>
          <IconButton className={classes.backBtn} onClick={this.handleClose} color="inherit">
            <ArrowBackIos />
          </IconButton>
          
          <div className={classes.grow} />
          <div className={classes.search}>
            <div className={classes.searchIcon}>
              <SearchIcon />
            </div>
            <InputBase
              autoFocus
              name="searchKey"
              placeholder="Search…"
              value={searchKey}
              onChange={this.handleChange}
              classes={{
                root: classes.inputRoot,
                input: classes.inputInput,
              }}
            />
          </div>
        </Toolbar>
        </AppBar>
      </Dialog>
      <SwipeableDrawer
          open={this.state.left}
          onClose={this.toggleDrawer('left', false)}
          onOpen={this.toggleDrawer('left', true)}
        >
          <div
            tabIndex={0}
            role="button"
            id="sidebar" className="sidebar-wrapper"
          >
              <div className="sidebar-content mCustomScrollbar _mCS_1 mCS-autoHide desktop mCS_no_scrollbar">
              <div id="mCSB_1" className="mCustomScrollBox mCS-light mCSB_vertical mCSB_inside" style={{maxHeight: '838px',tabindex:0}}>
              <div id="mCSB_1_container" className="mCSB_container mCS_y_hidden mCS_no_scrollbar_y" style={{position: 'relative', left: '0px', top: '0px'}} dir="ltr">
                <div className="sidebar-header" id="mCSB_1_container_userInfo">
                    <div className="user-info"> 
                        <div className="user-status">                 
                            <a href="#"><span className="label label-success" id="level" style={{color: '#38b573'}}>LV  1</span></a>                           
                        </div>
                        <span className="user-role">Member</span>
                    </div>
                    <p><a href="javascript:void(0)" id="toggle-sidebar" style={{opacity: 1, fontSize: '2.6em'}}><i className="fa fa-github"></i></a></p>
                    <p style={{paddingTop: '36px',margin:0,fontSize: '1.2em'}}><a href="javascript:void(0)">{user ? `${user.username}` : "Lockey"}</a></p>

                </div>
                <div className="sidebar-search">
                    <div>                   
                        <div className="input-group">                          
                          <InputBase
                            id="mymotto" 
                            placeholder="Your motto here"
                            style={{color:'#fff'}}
                          />
                        </div>
                    </div>                    
                </div>
                <div className="sidebar-menu">
                    <ul>
                        <li className="header-menu"><span>My Zone</span></li>
                        <li className="sidebar-dropdown" onClick={this.changeOpenList('myPosts')}>
                            <a href="#"><i className="fa fa-arrow-circle-o-up"></i><span>My Posts</span><span className="label label-danger">New</span></a>
                            {openList === 'myPosts' && <div>
                                <ul className='dropdownUl'>
                                    <li><a href="#">post 1</a> </li>
                                    <li><a href="#">post 2</a></li>
                                    <li><a href="#">post 3</a></li>
                                    <li><a href="#">post 4</a></li>
                                </ul>
                            </div>}
                        </li>                  
                        <li className="sidebar-dropdown" onClick={this.changeOpenList('myViews')}>
                            <a href="#"><i className="fa fa-eye"></i><span>My Views</span><span className="badge paperNos">0</span></a>
                            {openList === 'myViews' && <div>
                                <ul className='dropdownUl'>
                                    <li><a href="#">view 1</a></li>
                                    <li><a href="#">view 2</a></li>
                                    <li><a href="#">view 3</a></li>
                                    <li><a href="#">view 4</a></li>
                                </ul>
                            </div>}
                        </li>
                        <li className="sidebar-dropdown" onClick={this.changeOpenList('myClasses')}>
                            <a href="#"><i className="fa fa-bank"></i><span>My Classes</span></a>
                            {openList === 'myClasses' && <div>
                            <ul className='dropdownUl'>
                                    <li><a href="#">class 1</a></li>
                                    <li><a href="#">class 2</a></li>
                                    <li><a href="#">class 3</a></li>
                                    <li><a href="#">class 4</a></li>
                                </ul>
                            </div>}
                        </li>
                        <li className="sidebar-dropdown" onClick={this.changeOpenList('myLives')}>
                            <a href="#"><i className="fa fa-video-camera"></i><span>My Lives</span></a>
                            {openList === 'myLives' && <div>
                            <ul className='dropdownUl'>
                                    <li><a href="#">live 1</a></li>
                                    <li><a href="#">live 2</a></li>
                                    <li><a href="#">live 3</a></li>
                                    <li><a href="#">live 4</a></li>
                                </ul>
                            </div>}
                        </li>
                        <li className="header-menu" id='myRelations'><span>My Relation</span></li>
                        <li><a href="#"><i className="fa fa-foursquare"></i><span>Fans</span><span className="badge">96</span></a></li>                   
                        <li><a href="#"><i className="fa fa-tripadvisor"></i><span>Follows</span><span className="badge">69</span></a></li>
                        <li><a href="#"><i className="fa fa-user-plus"></i><span>Friends</span><span className="badge">68</span></a></li>
                        <li><a href="#"><i className="fa fa-group"></i><span>Groups</span><span className="badge">12</span></a></li>
                        </ul>
                   </div>         
                </div><div id="mCSB_1_scrollbar_vertical" className="mCSB_scrollTools mCSB_1_scrollbar mCS-light mCSB_scrollTools_vertical" style={{display: 'none'}}><div className="mCSB_draggerContainer"><div id="mCSB_1_dragger_vertical" className="mCSB_dragger" style={{position: 'absolute', minHeight:'0px', display: 'block', height: '0px', top: '0px'}}><div className="mCSB_dragger_bar" style={{lineHeight: '0px'}}></div></div><div className="mCSB_draggerRail"></div></div></div></div></div>
        
                <div className="sidebar-footer" onClick={this.toggleDrawer('left', false)}>
                    <Button component={LoginLink} style={{minWidth:0}}><i className="fa fa-bell sidebar-footer-fa"></i><span className="label label-warning notification">3</span></Button>
                    <Button component={LoginLink} style={{minWidth:0}}><i className="fa fa-gear sidebar-footer-fa"></i><span className="label label-success notification">7</span></Button>
                    <Button onClick={this.props.logout} component={LoginLink} style={{minWidth:0}}><i className="fa fa-power-off sidebar-footer-fa"></i></Button>
                </div>
           </div>
        </SwipeableDrawer>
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
              <BottomNavigationAction  selected className={classes.bottomNavAct} component='span' label={'搜索'} icon={<SearchIcon/>} onClick={this.handleClickOpen}/>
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
              <BottomNavigationAction  selected className={classes.bottomNavAct} label={'我'} component={this.props.isAuthenticated ? "span" : LoginLink} icon={<AccountCircle/>} onClick={this.handleProfileMenuOpen}/>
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
  auth: PropTypes.object.isRequired,
  classes: PropTypes.object,
  logout: PropTypes.func,
}

SearchAppBar.defaultProps = {
  data: {},
}

function mapStateToProps(state) {
  return {
    isAuthenticated: state.auth.isAuthenticated,
    auth: state.auth,
  }
}

const Header = connect(mapStateToProps,{logout})(SearchAppBar)

export default withStyles(styles, { withTheme: true })(Header)