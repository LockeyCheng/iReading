import React from "react";
import { connect } from "react-redux";
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import classNames from 'classnames'

import SwipeableTextMobileStepper from '../components/Steps'
import BottomNavigationAction from '@material-ui/core/BottomNavigationAction';
import Typography from '@material-ui/core/Typography'

import { NavLink } from 'react-router-dom'
import Button from '@material-ui/core/Button'

import Grid from '@material-ui/core/Grid'

import GridList from '@material-ui/core/GridList';
import GridListTile from '@material-ui/core/GridListTile';
import GridListTileBar from '@material-ui/core/GridListTileBar'
import Card from '@material-ui/core/Card';
import CardHeader from '@material-ui/core/CardHeader';
import CardMedia from '@material-ui/core/CardMedia';
import CardContent from '@material-ui/core/CardContent';
import CardActions from '@material-ui/core/CardActions';
import Avatar from '@material-ui/core/Avatar';
import IconButton from '@material-ui/core/IconButton';
import red from '@material-ui/core/colors/red';

import MovieRounded from '@material-ui/icons/MovieRounded'
import BottomNavigation from '@material-ui/core/BottomNavigation'
import Shop from '@material-ui/icons/Shop'
import SupervisedUserCircle from '@material-ui/icons/SupervisedUserCircle'
import Book from '@material-ui/icons/Book'
import Star from '@material-ui/icons/Star'
import SettingsInputAntenna from '@material-ui/icons/SettingsInputAntenna'
import Player from 'griffith'
import BubbleChart from '@material-ui/icons/BubbleChart'
import LinkedCamera from '@material-ui/icons/LinkedCamera'
import FooterNavigation from "../components/Footer";
import { loadHomeDetails,  getUserInfo, loadAllArts, getOrgArts} from '../actions'
import CircularProgress from '@material-ui/core/CircularProgress';
const testVideo1 = {
  id: "zhihu2018",
  title: "zhihu2018",
  cover: "https://zhstatic.zhihu.com/cfe/griffith/zhihu2018.jpg",
  duration: 120,
  sources: {hd: {
    play_url: 'https://zhstatic.zhihu.com/cfe/griffith/zhihu2018_hd.mp4',
  },
  sd: {
    play_url: 'https://zhstatic.zhihu.com/cfe/griffith/zhihu2018_sd.mp4',
  }},
  src: "https://zhstatic.zhihu.com/cfe/griffith/zhihu2018_sd.mp4"
};

const testVideo2 = {
  id: "zhihu2018",
  title: "zhihu2018",
  cover: "static/medias/video/trailer_hd.png",
  duration: 120,
  sources: {hd: {
    play_url: 'static/medias/video/trailer_hd.mp4',
  },
  sd: {
    play_url: 'static/medias/video/trailer_hd.mp4',
  }},
  src: "static/medias/video/trailer_hd.mp4"
};
const bookType = {
  novel:{
    img: 'static/images/plant.jpg',
    title: 'Novel',
    desc: '精选小说',
    books:[
      {
        img: 'static/images/kiteRunner.jpg',
        title: 'The kite Runner',
        desc:'The kite Runner',
        auth: 'Lockey',
        score: 94
      },
      {
        img: 'static/images/xshare.jpg',
        title: '嫌疑人X的献身',
        desc:'嫌疑人X的献身',
        auth: 'Lockey',
        score: 91
      },
      {
        img: 'static/images/kiteRunner.jpg',
        title: 'The kite Runner',
        desc:'The kite Runner',
        auth: 'Lockey',
        score: 94
      },
      {
        img: 'static/images/xshare.jpg',
        title: '嫌疑人X的献身',
        desc:'嫌疑人X的献身',
        auth: 'Lockey',
        score: 91
      }
    ]
  },
  essay:{
    img: 'static/images/manmoon.png',
    title: 'Essay',
    desc: '漫谈散文',
    books:[
      {
        img: 'static/images/manmoon.png',
        title: 'The Mythical Man-Month',
        desc: 'Essays on Software Engineering',
        auth: 'Lockey',
        score: 94
      },
      {
        img: 'static/images/xshare.jpg',
        title: '嫌疑人X的献身',
        desc:'嫌疑人X的献身',
        auth: 'Lockey',
        score: 91
      },
      {
        img: 'static/images/kiteRunner.jpg',
        title: 'The kite Runner',
        desc:'The kite Runner',
        auth: 'Lockey',
        score: 94
      },
      {
        img: 'static/images/xshare.jpg',
        title: '嫌疑人X的献身',
        desc:'嫌疑人X的献身',
        auth: 'Lockey',
        score: 91
      }
    ]
  }
}

function desc(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}

function stableSort(array, cmp) {
  const stabilizedThis = array.map((el, index) => [el, index]);
  stabilizedThis.sort((a, b) => {
    const order = cmp(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });
  return stabilizedThis.map(el => el[0]);
}

function getSorting(order, orderBy) {
  return order === 'desc' ? (a, b) => desc(a, b, orderBy) : (a, b) => -desc(a, b, orderBy);
}


const styles = theme => ({
  root: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    width: '100%',
    background: 'transparent'
  },
  icon: {
    color: 'white',
  },
  paper: {
    textAlign: 'center',
    color: theme.palette.text.secondary,
    background: 'transparent',
    boxShadow: 'none',
  },
  titleBar:{
    borderRadius: '9px 9px 0px 0px'
  },
  bookTitleBar:{
    background:'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)',
    textAlign:'center'
  },
  articleFa: {
    padding: '3px 6px',
    margin: 3
  },
  recmArticleDiv:{
    padding: 6,
    margin: 3,
    marginLeft: 20,
    borderRadius: 8,
    boxShadow:'0px 1px 3px 0px rgba(191, 170, 170, 0.2), 0px 1px 1px 0px rgba(56, 53, 53, 0.14), 0px 2px 1px -1px rgba(138, 136, 136, 0.12)'
  },
  indentP:{
    textIndent: theme.spacing.unit*2,
    color:'#8c8c8c',
    marginBottom: -8
  },
  articleFaP:{
    textAlign: 'center',
    //marginTop: '-23px',
    //position: 'absolute',
    fontSize: '0.9em',
    zIndex: 1,
    width: '100%',
    color: '#6d6d6d',
    marginTop: -12,
    marginBottom: -3,
  },
  articleHomeTitle:{
    background: 'rgba(0, 0, 0, 0.5)',
  },
  image: {
    position: 'relative',
    boxShadow: '0px 1px 3px 0px rgba(0, 0, 0, 0.2), 0px 1px 1px 0px rgba(57, 17, 101, 0.14), 0px 2px 1px -1px rgba(0, 0, 0, 0.12)',
    borderRadius: 6,
    minHeight: 116,
    [theme.breakpoints.down('xs')]: {
      width: '100% !important', // Overrides inline-style
      minHeight: 113,
    },
    '&:hover, &$focusVisible': {
      zIndex: 1,
      '& $imageBackdrop': {
        opacity: 0.15,
      },
      '& $imageMarked': {
        opacity: 0,
      },
      '& $imageTitle': {
        border: '1px solid currentColor',
      },
    },
  },
  focusVisible: {},
  imageButton: {
    position: 'absolute',
    height: 116,
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.common.white,
  },
  imageSrc: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundSize: 'cover',
    backgroundPosition: 'center 40%',
  },
  imageBackdrop: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 116,
    top: 0,
    bottom: 0,
    borderRadius: 5,
    backgroundColor: theme.palette.common.black,
    opacity: 0.4,
    transition: theme.transitions.create('opacity'),
  },
  imageTitle: {
    position: 'relative',
    padding: `${theme.spacing.unit}px ${theme.spacing.unit}px ${theme.spacing.unit + 6}px`,
    textAlign: 'center'
  },
  imageMarked: {
    height: 3,
    width: 18,
    backgroundColor: theme.palette.common.white,
    position: 'absolute',
    bottom: -2,
    left: 'calc(50% - 9px)',
    transition: theme.transitions.create('opacity'),
  },
  introAndFa:{
    minHeight: 56,
    marginTop: 116,
    padding: '6px 16px',
  },
  appBar:{
    background: 'transparent',
    boxShadow: 'none',
    borderTop: 'solid 1px #e8e8e8',
  },
  media: {
    height: 0,
    paddingTop: '32%', // 16:9
  },
  expand: {
    transform: 'rotate(0deg)',
    marginLeft: 'auto',
    transition: theme.transitions.create('transform', {
      duration: theme.transitions.duration.shortest,
    }),
  },
  expandOpen: {
    transform: 'rotate(180deg)',
  },
  avatar: {
    backgroundColor: red[500],
  },
  fa16:{
    fontSize: '16px'
  },
  cardHeader:{
    padding: 8
  },
  cardAction:{
    padding: 0,
    borderTop:'solid 1px #efefef'
  },
  gridListDiv:{
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    overflow: 'hidden',
  },
  gridList: {
    flexWrap: 'nowrap',
    // Promote the list into his own layer on Chrome. This cost memory but helps keeping high FPS.
    transform: 'translateZ(0)',
  },
  title: {
    color: theme.palette.primary.light,
  },
  titleBar: {
    background:
      'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)',
  },
  icon: {
    color: 'rgba(255, 255, 255, 0.54)',
  },
  bookType:{
    borderRadius: '50%',
    border: 'solid 1px #e6d5cb',
    height: '56px',
    width: '55px',
  },
  bookMarks:{
    position: 'absolute',
    left: '0px',
    marginTop: 0,
    zIndex: 1,
    background: '#424a48',
    padding: '4px',
    color: '#fff',
    borderRadius: 2,
  },
});

let orgs = (arr)=>{
  let ret = false
  for(let i in arr){
    if(arr[i]){
      ret = i
      break
    }
  }
  return ret
}

const rankColors=['#ff6700','#d66c65','rgb(128, 85, 82)','#968e8e']
class HomePage extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      value: 'hit',
      artLoadLimit: 6,
    }
  }

  componentWillMount(){
    if(!this.props.allArtsRet.data){
      this.props.loadAllArts()
    }
    this.props.loadHomeDetails()
  }

  handleChangeNav = (event, value) => {
    this.setState({ value });
  };

  goSpecificCats = cat => e =>{
    this.props.history.push('/category?cat='+cat)
  }

  loadMore = () =>{
    this.setState({
      artLoadLimit: this.state.artLoadLimit + 6
    })
  }

  getOrgArts = () =>{
    let userOrg = this.props.userInfoRet.code === 0 ? orgs(this.props.userInfoRet.data.org) : false
    if(userOrg){
      this.props.getOrgArts(userOrg)
    }
  }
/*
 <div>
  <Grid container spacing={24} style={{width: '100%',margin:0}}>
    <Grid item xs={12} style={{padding: '8px 0'}}>
      <Paper className={classes.paper}>
      {category.map((item,idx)=>(
        <div style={{display:'inline-block',textAlign:'center',borderRadius: '50%',padding:'0px 8px',fontSize: '0.8em'}} key={idx}><BottomNavigationAction  selected style={{color:item.color,padding: '16px 0px', margin: 1,fontWeight: 'bold', borderRadius:'50%',background:item.background,border:'solid 1px white'}} label={item.name} icon={item.cn} onClick={this.goSpecificCats(item.name)}/></div>
      ))}
      </Paper>
    </Grid>
  </Grid>
  </div>


  <BottomNavigationAction label="直播" component="span" value="live" className={classes.navBottom} icon={<LinkedCamera />} />
          <BottomNavigationAction label="微课" component="span" value="lesson" className={classes.navBottom} icon={<Shop />} />
  */

  render() {
    const { classes, userInfoRet, allArtsRet, orgArtsRet} = this.props
    let starArts = allArtsRet.data ? allArtsRet.data : []
    let orgArts = orgArtsRet.data ? orgArtsRet.data : []
    const { value, artLoadLimit } = this.state
    let userOrg = userInfoRet.code === 0 ? orgs(userInfoRet.data.org) : false
    const order = 'desc'
    const orderBy = 'views'
    return (
      <div className={classes.root}>
        <SwipeableTextMobileStepper/>
        <div className={classes.gridListDiv} style={{width: '100%',height: 60, border: '1px solid rgb(239, 239, 239)'}}>
        <GridList className={classes.gridList} cols={2.5} style={{width: '100%'}}>
        <BottomNavigation
          value={value}
          onChange={this.handleChangeNav}
          showLabels
          style={{width: '139%',height: 67, background: 'transparent'}}
        >
          <BottomNavigationAction label="推荐"  component="span" value="hit" className={classes.navBottom} icon={<Star />} />
          <BottomNavigationAction label="热文" component="span" value="hot" className={classes.navBottom} icon={<SettingsInputAntenna />} />
          {userOrg && <BottomNavigationAction label={userOrg} component="span" value={userOrg} className={classes.navBottom} onClick={this.getOrgArts} icon={<SupervisedUserCircle />} />}
          <BottomNavigationAction label="好书" component="span" value="book" className={classes.navBottom} icon={<Book />} />
          
          <BottomNavigationAction label="访谈" component="span" value="talk" className={classes.navBottom} icon={<MovieRounded />} />
          <BottomNavigationAction label="更多" component="span" value="more" className={classes.navBottom} icon={<BubbleChart />} />
        </BottomNavigation>
      </GridList>
      </div>
      {value === 'hit' && <Grid container spacing={24} style={{width: '100%', overflowX: 'hidden',overflowY: 'scroll',margin: 0,marginBottom: 6}}>
          {starArts.slice(0,artLoadLimit).map(art => (
            <Grid 
              key={art.title}
              className={classes.image}
              style={{
                width: '42%',
                margin: '6px 4%',
              }}
            >
              <span
                className={classes.imageSrc}
                style={{
                  backgroundImage: `url(${art.poster})`,
                  height: 116,
                  borderRadius: 5
                }}
              />
              <span className={classes.imageBackdrop} />
              <span className={classes.imageButton}>
                <Typography
                  component={props => <NavLink to={`/article?id=${art.id}`} {...props} />}
                  variant="subtitle1"
                  color="inherit"
                  className={classes.imageTitle}
                >
                  {art.title}
                  <span className={classes.imageMarked} />
                </Typography>
              </span>
              <div className={classes.introAndFa}>
              <p className={classes.indentP}>{art.desc.length >100 ? art.desc.slice(0,99)+'...' : art.desc}</p>
              <hr/>
              <p className={classes.articleFaP}><span className={classNames(classes.articleFa,'fa fa-eye')}> {art.views}</span><span className={classNames(classes.articleFa,'fa fa-commenting')}> {art.comments}</span><span className={classNames(classes.articleFa,'fa fa-heart')}> {art.hearts.length}</span><span className={classNames(classes.articleFa,'fa fa-share-alt')}>{art.shares}</span></p>
              </div>
              </Grid>
            ))
          }
           <p style={{textAlign:'center',width:'96%'}}><Button
            style={{margin:4,color:'#9f82ad'}}
            onClick={this.loadMore}
            component='span'
          >
          {artLoadLimit > starArts.length ? '已经到底了额':'加载更多'}
          {starArts.length <=0 && <CircularProgress className={classes.progress} />}
          </Button>
          </p>
        </Grid>
      }
      {value === 'hot' && <Grid container spacing={24} style={{width: '100%', overflowX: 'hidden',overflowY: 'scroll',margin: 0,marginBottom: 6}}>
      {stableSort(starArts, getSorting(order, orderBy))
                .slice(0, 10)
                .map((art, idx) => {
                  return (
                    <Grid 
                    key={idx}
          className={classes.image}
          style={{
            width: '42%',
            margin: '6px 4%',
          }}
        >
          <Card style={{padding: 8}}>
              <CardHeader
                className={classes.cardHeader}
                avatar={
                  <Avatar aria-label="Recipe" className={classes.avatar} style={{background: idx < 4 ? rankColors[idx] : '#968e8e'}}>{idx+1}</Avatar>
                }
                title={art.title.slice(0,30)+'...'}
                subheader={(new Date(art.createTime)).toLocaleString()}
              />
              <CardMedia
                className={classes.media}
                image={art.poster || 'https://cn.bing.com/th?id=OHR.PuffinSkomer_ZH-CN4039641381_1920x1080.jpg&rf=LaDigue_1920x1080.jpg&pid=hp'}
                title={art.title}
              />
              <CardContent className={classes.cardHeader}>
                <Typography variant="body2" color="textSecondary" component={props => <NavLink to={`/article?id=${art.id}`} {...props} />}>
                   {(art.desc && (art.desc.length >100 ? art.desc.slice(0,99)+'...' : art.desc)) || 'This impressive paella is a perfect party dish and a fun meal to cook together with your guests. Add 1 cup of frozen peas along with the mussels, if you like.'}
                </Typography>
              </CardContent>
              <CardActions className={classes.cardAction}>
                <IconButton aria-label="Add to favorites" className={classes.fa16}>
                  <span className="fa fa-eye">{art.views}</span>
                </IconButton>
                <IconButton aria-label="Share" className={classes.fa16}>
                  <span className="fa fa-commenting">{art.comments}</span>
                </IconButton>
                <IconButton aria-label="Share" className={classes.fa16}>
                  <span className="fa fa-heart">{art.hearts.length}</span>
                </IconButton>
                <IconButton aria-label="Share" className={classes.fa16}>
                  <span className="fa fa-share-alt">{art.shares}</span>
                </IconButton>
              </CardActions>
            </Card>
          </Grid>)
          })}
          {starArts.length <=0 && <CircularProgress className={classes.progress} />}
      </Grid>
      }
      {value === 'book' && <Grid container spacing={24} style={{width: '100%', overflowX: 'hidden',overflowY: 'scroll', marginTop: 4}}>
      {Object.keys(bookType).map((types, idx) => (
        <div key={idx} style={{margin: 2}}>
          <span className={classes.bookMarks}>{bookType[types].desc}</span>
          <GridList className={classes.gridList} cols={2.5}>
            {bookType[types].books.map((book,idx) => (
              <GridListTile key={idx}>
                <img src={book.img} alt={book.title} style={{width: '100%',borderRadius: '50%'}}/>
                <GridListTileBar
                  title={book.title}
                  subtitle={<span>by: {book.auth}</span>}
                />
              </GridListTile>
            ))}
          </GridList>
        </div>
      ))}
      </Grid>
      }
      {value === 'lesson' && <Grid container spacing={24} style={{width: '100%', overflowX: 'hidden',overflowY: 'scroll',margin: 0,marginBottom: 6}}>
      
        <Grid item sm={3}><Player {...testVideo1} /></Grid>
        <Grid item sm={3}><Player {...testVideo2} /></Grid>
        <Grid item sm={3}>This is a test tes tes tes tset set se t setset</Grid>
        <Grid item sm={3}>This is a test tes tes tes tset set se t setset</Grid>
        <Grid item sm={3}>This is a test tes tes tes tset set se t setset</Grid>
      </Grid>
      }
      {value === 'article' && <Grid container spacing={24} style={{width: '100%', overflowX: 'hidden',overflowY: 'scroll',margin: 0,marginBottom: 6}}>
      <Grid
          className={classes.image}
          style={{
            width: '42%',
            margin: '6px 4%',
          }}
        >
        <p>article</p>
        </Grid>
      </Grid>
      }
      {value === 'talk' && <Grid container spacing={24} style={{width: '100%', overflowX: 'hidden',overflowY: 'scroll',margin: 0,marginBottom: 6}}>
      <Grid
          className={classes.image}
          style={{
            width: '42%',
            margin: '6px 4%',
          }}
        >
        <p>talk</p>
        </Grid>
      </Grid>
      }
      {value === userOrg && <Grid container spacing={24} style={{width: '100%', overflowX: 'hidden',overflowY: 'scroll',margin: 0,marginBottom: 6}}>
          {orgArts.slice(0,artLoadLimit).filter(item=>item.orgBelong === userOrg).map(art => (
            <Grid 
              key={art.title}
              className={classes.image}
              style={{
                width: '42%',
                margin: '6px 4%',
              }}
            >
              <span
                className={classes.imageSrc}
                style={{
                  backgroundImage: `url(${art.poster})`,
                  height: 116,
                  borderRadius: 5
                }}
              />
              <span className={classes.imageBackdrop} />
              <span className={classes.imageButton}>
                <Typography
                  component={props => <NavLink to={`/article?id=${art.id}&org=${userOrg}`} {...props} />}
                  variant="subtitle1"
                  color="inherit"
                  className={classes.imageTitle}
                >
                  {art.title}
                  <span className={classes.imageMarked} />
                </Typography>
              </span>
              <div className={classes.introAndFa}>
              <p className={classes.indentP}>{art.desc}</p>
              <hr/>
              <p className={classes.articleFaP}><span className={classNames(classes.articleFa,'fa fa-eye')}> {art.views}</span><span className={classNames(classes.articleFa,'fa fa-commenting')}> {art.comments}</span><span className={classNames(classes.articleFa,'fa fa-heart')}> {art.hearts.length}</span><span className={classNames(classes.articleFa,'fa fa-share-alt')}>{art.shares}</span></p>
              </div>
              </Grid>
            ))
          }
           <p style={{textAlign:'center',width:'96%'}}><Button
            style={{margin:4,color:'#9f82ad'}}
            onClick={this.loadMore}
            component='span'
          >
          {artLoadLimit > starArts.length ? '已经到底了额':'加载更多'}
          </Button>
          </p>
        </Grid>
      }
      {value === 'playground' && <Grid container spacing={24} style={{width: '100%', overflowX: 'hidden',overflowY: 'scroll',margin: 0,marginBottom: 6}}>
      <Grid
          className={classes.image}
          style={{
            width: '42%',
            margin: '6px 4%',
          }}
        >
        <p>playground</p>
        </Grid>
      </Grid>
      }
      {value === 'live' && <Grid container spacing={24} style={{width: '100%', overflowX: 'hidden',overflowY: 'scroll',margin: 0,marginBottom: 6}}>
      <Grid
          className={classes.image}
          style={{
            width: '42%',
            margin: '6px 4%',
          }}
        >
        <p>Live</p>
        </Grid>
      </Grid>
      }
      <FooterNavigation/>
    </div>
    );
  }
}

HomePage.propTypes = {
  classes: PropTypes.object,
  history: PropTypes.object,
  loadHomeDetails: PropTypes.func.isRequired,
  getUserInfo: PropTypes.func.isRequired,
  loadAllArts: PropTypes.func.isRequired,
  getOrgArts: PropTypes.func.isRequired,
  homeDetailsRet: PropTypes.object,
  userInfoRet: PropTypes.object,
  allArtsRet: PropTypes.object,
  orgArtsRet: PropTypes.object,
}

HomePage.defaultProps = {
  homeDetailsRet: {},
  userInfoRet: {},
  allArtsRet:{},
  orgArtsRet:{},
}

function mapStateToProps(state) {
  return {
    homeDetailsRet: state.homeDetails.homeDetailsRet,
    userInfoRet: state.userInfo.userInfoRet,
    allArtsRet: state.allArts.allArtsRet,
    orgArtsRet: state.orgArts.orgArtsRet
  }
}

const Home = connect(mapStateToProps,{ loadHomeDetails, getUserInfo, loadAllArts, getOrgArts })(HomePage)

export default withStyles(styles, { withTheme: true })(Home)
