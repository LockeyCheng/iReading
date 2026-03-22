import React from "react";
import { connect } from "react-redux";
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import classNames from 'classnames'
import ButtonBase from '@material-ui/core/ButtonBase';
import SwipeableTextMobileStepper from '../layout/Steps'
import BottomNavigationAction from '@material-ui/core/BottomNavigationAction';
import Typography from '@material-ui/core/Typography'
import RestoreIcon from '@material-ui/icons/Restore';
import SwapHoriz from '@material-ui/icons/SwapHoriz'
import SwapHorizontalCircle from '@material-ui/icons/SwapHorizontalCircle'
import { NavLink } from 'react-router-dom'
import Button from '@material-ui/core/Button'
import Favorite from '@material-ui/icons/Favorite'
import Info from '@material-ui/icons/Info'
import OfflineBolt from '@material-ui/icons/OfflineBolt'
import History from '@material-ui/icons/History'
import Pets from '@material-ui/icons/Pets'
import Opacity from '@material-ui/icons/Opacity'
import Stars from '@material-ui/icons/Stars'
import Camera from '@material-ui/icons/Camera'
import MonetizationOn from '@material-ui/icons/MonetizationOn'
import Grid from '@material-ui/core/Grid'
import StarBorderIcon from '@material-ui/icons/StarBorder';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import AppBar from '@material-ui/core/AppBar';
import Paper from '@material-ui/core/Paper';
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
import CardActionArea from '@material-ui/core/CardActionArea';
import ListSubheader from '@material-ui/core/ListSubheader';
import MovieRounded from '@material-ui/icons/MovieRounded'
import BottomNavigation from '@material-ui/core/BottomNavigation'
import Explore from '@material-ui/icons/Explore'
import PlayCircleFilled from '@material-ui/icons/PlayCircleFilled'
import Nature from '@material-ui/icons/Nature'
import GroupWork from '@material-ui/icons/GroupWork'
import WatchLater from '@material-ui/icons/WatchLater'
import Album from '@material-ui/icons/Album'
import InfoIcon from '@material-ui/icons/Info'
import Book from '@material-ui/icons/Book'
import Star from '@material-ui/icons/Star'
import SettingsInputAntenna from '@material-ui/icons/SettingsInputAntenna'
import Player from 'griffith'
import Shop from '@material-ui/icons/Shop'
import BubbleChart from '@material-ui/icons/BubbleChart'
import LinkedCamera from '@material-ui/icons/LinkedCamera'
import { getLeads } from '../../actions/utils'
const HomeLink = props => <NavLink to="/" {...props} />
const DiscoveryLink = props => <NavLink to="/discovery" {...props} />
const ReviewLink = props => <NavLink to="/review" {...props} />
const MediaLink  = props => <NavLink to="/media" {...props} />
const CreationLink = props => <NavLink to="/creation" {...props} />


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

const category = [
  {
    name: 'Economy',
    cn: '经济',
    featured: <MonetizationOn/>,
    cols: 0.5,
    color: 'rgb(169, 106, 93)',
    background: 'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(241, 255, 255)), linear-gradient(70deg, rgb(255, 239, 232) 32%, rgb(245, 232, 245))',//'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(224, 255, 254)), linear-gradient(70deg, rgb(249, 228, 218) 32%, rgb(232, 219, 232))',
  },
  {
    name: 'Literature',
    cn: '文学',
    color:'rgb(0, 173, 195)',
    featured: <Camera/>,
    background: 'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(241, 255, 255)), linear-gradient(70deg, rgb(255, 239, 232) 32%, rgb(245, 232, 245))',//'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(227, 255, 254)), linear-gradient(70deg, rgb(255, 236, 221) 32%, rgb(231, 245, 243))',
    cols: 1
  },
  {
    name: 'Tech',
    cn: '科学',
    color:'rgb(136, 103, 177)',
    featured: <Favorite/>,
    cols: 0.5,
    background: 'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(241, 255, 255)), linear-gradient(70deg, rgb(255, 239, 232) 32%, rgb(245, 232, 245))',//'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(232, 255, 254)), linear-gradient(70deg, rgb(228, 241, 226) 32%, rgb(255, 228, 228))',
  },
  {
    name: 'Education',
    cn: '教育',
    featured: <Stars/>,
    color:'rgb(25, 154, 255)',
    background: 'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(241, 255, 255)), linear-gradient(70deg, rgb(255, 239, 232) 32%, rgb(245, 232, 245))',//'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(234, 255, 254)), linear-gradient(70deg, rgb(241, 231, 255) 32%, rgb(216, 255, 249))',
    cols: 1
  },
  {
    name: 'Travel',
    cn: '旅行',
    color:'rgb(169, 106, 93)',
    featured: <Pets/>,
    background: 'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(248, 239, 255)), linear-gradient(70deg, rgb(255, 237, 222) 32%, rgb(233, 253, 253))',
    cols: 0.4
  },
  {
    name: 'Politic',
    cn: '政治',
    color:'rgb(0, 173, 195)',
    featured: <Opacity/>,
    background: 'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(248, 239, 255)), linear-gradient(70deg, rgb(247, 247, 247) 32%, rgb(255, 237, 222))',//linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(246, 236, 255)), linear-gradient(70deg, rgb(233, 240, 255) 32%, rgb(229, 255, 250))',
    cols: 0.4
  },
  {
    name: 'Sports',
    cn: '体育',
    color:'rgb(136, 103, 177)',
    featured: <OfflineBolt/>,
    background: 'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(248, 239, 255)), linear-gradient(70deg, rgb(255, 237, 222) 32%, rgb(233, 253, 253))',//'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(243, 230, 255)), linear-gradient(70deg, rgb(232, 255, 251) 32%, rgb(251, 228, 213))',
    cols: 0.4
  },
  {
    name: 'More',
    cn: '更多',
    color:'#ff7a56',
    featured: <BubbleChart/>,
    background: 'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(248, 239, 255)), linear-gradient(70deg, rgb(247, 247, 247) 32%, rgb(255, 237, 222))',//'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(252, 235, 255)), linear-gradient(70deg, rgb(228, 228, 228) 32%, rgb(255, 226, 218))',
    cols: 0.4
  }
]
const tileData = [
  {
    img: 'static/images/mushroom.jpg',
    title: "America's stockmarket passes a milestone",
    intro: 'Record or not, America’s bull market keeps going. ON AUGUST 22nd America’s bull market inequities turned 3,453 days old.',
    author: 'author',
    name: 'Economy',
    cn: '经济',
    id: "787addbe6f3aa0d994d8d8b2ecd83ed9",
    featured: <MonetizationOn/>,
    cols: 0.5,
    color: 'rgb(197, 126, 126)',
    background: 'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(241, 255, 255)), linear-gradient(70deg, rgb(255, 239, 232) 32%, rgb(245, 232, 245))',//'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(224, 255, 254)), linear-gradient(70deg, rgb(249, 228, 218) 32%, rgb(232, 219, 232))',
  },
  {
    img: 'static/images/honey.jpg',
    title: "A bleak view of the future",
    intro: 'Young people are pessimistic about the economy, business and their own progress',
    author: 'author',
    id: "2671c082ac9ea59cda9d940efb77e732",
    name: 'Literature',
    cn: '文学',
    color:'rgb(0, 198, 224)',
    featured: <Camera/>,
    background: 'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(241, 255, 255)), linear-gradient(70deg, rgb(255, 239, 232) 32%, rgb(245, 232, 245))',//'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(227, 255, 254)), linear-gradient(70deg, rgb(255, 236, 221) 32%, rgb(231, 245, 243))',
    cols: 1
  },
  {
    img: 'static/images/hats.jpg',
    title: "The race to become Britain’s next PM",
    intro: 'Rivals to succeed Theresa May are jockeying for position race to succeed Theresa May as leader of the Conservative Party, and thus prime minister, has been going on ever since her disastrous election performance two years ago.',
    author: 'author',
    id: "f8a23af9e2197e0865af4ee8976be8ef",
    name: 'Star',
    cn: '科学',
    featured: <Stars/>,
    color:'rgb(68, 228, 218)',
    background: 'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(241, 255, 255)), linear-gradient(70deg, rgb(255, 239, 232) 32%, rgb(245, 232, 245))',//'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(234, 255, 254)), linear-gradient(70deg, rgb(241, 231, 255) 32%, rgb(216, 255, 249))',
    cols: 1
  },
  {
    img: 'static/images/20190601_woc138.png',
    title: "Increasing access to abortions may have reduced America’s crime rate",
    intro: 'ANTI-ABORTION POLICIES are on the rise in America. Influenced mainly by objections from religious conservatives',
    id: "185514cac6b2488a7c1d0816dd6a695a",
    color:'rgb(0, 216, 245)',
    author: 'author',
    name: 'Education',
    cn: '教育',
    featured: <Opacity/>,
    background: 'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(248, 239, 255)), linear-gradient(70deg, rgb(247, 247, 247) 32%, rgb(255, 237, 222))',//linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(246, 236, 255)), linear-gradient(70deg, rgb(233, 240, 255) 32%, rgb(229, 255, 250))',
    cols: 0.4
  },
  {
    img: 'static/images/plant.jpg',
    title: "“Once Upon a Time...in Hollywood” is entertaining but empty",
    intro: 'Quentin Tarantino’s new film is not much interested in the darker side of the movie business',
    id: "0df4e8ea9c74836d920582eb50337cd8",
    color:'rgb(0, 216, 245)',
    author: 'author',
    name: 'Opacity',
    featured: <Opacity/>,
    background: 'linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(248, 239, 255)), linear-gradient(70deg, rgb(247, 247, 247) 32%, rgb(255, 237, 222))',//linear-gradient(rgba(255, 255, 255, 0) 60%, rgb(246, 236, 255)), linear-gradient(70deg, rgb(233, 240, 255) 32%, rgb(229, 255, 250))',
    cols: 0.4
  }
]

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
  }
});

class HomePage extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      value: 'hit'
    }
  }

  componentDidMount(){
    this.props.getLeads()
  }

  handleChangeNav = (event, value) => {
    this.setState({ value });
  };

  goSpecificCats = cat => e =>{
    this.props.history.push('/category?cat='+cat)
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
  */
  render() {
    const { classes} = this.props
    const { value } = this.state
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
          <BottomNavigationAction label="好书" component="span" value="book" className={classes.navBottom} icon={<Book />} />
          <BottomNavigationAction label="直播" component="span" value="live" className={classes.navBottom} icon={<LinkedCamera />} />
          <BottomNavigationAction label="微课" component="span" value="lesson" className={classes.navBottom} icon={<Shop />} />
          <BottomNavigationAction label="访谈" component="span" value="talk" className={classes.navBottom} icon={<MovieRounded />} />
          <BottomNavigationAction label="操场" component="span" value="playground" className={classes.navBottom} icon={<Explore />} />
          <BottomNavigationAction label="更多" component="span" value="more" className={classes.navBottom} icon={<BubbleChart />} />
        </BottomNavigation>
      </GridList>
      </div>
      {value === 'hit' && <Grid container spacing={24} style={{width: '100%', overflowX: 'hidden',overflowY: 'scroll',margin: 0,marginBottom: 6}}>
          {tileData.map(image => (
            <Grid 
              key={image.title}
              className={classes.image}
              style={{
                width: '42%',
                margin: '6px 4%',
              }}
            >
              <span
                className={classes.imageSrc}
                style={{
                  backgroundImage: `url(${image.img})`,
                  height: 116,
                  borderRadius: 5
                }}
              />
              <span className={classes.imageBackdrop} />
              <span className={classes.imageButton}>
                <Typography
                  component={props => <NavLink to={`/article?id=${image.id}`} {...props} />}
                  variant="subtitle1"
                  color="inherit"
                  className={classes.imageTitle}
                >
                  {image.title}
                  <span className={classes.imageMarked} />
                </Typography>
              </span>
              <div className={classes.introAndFa}>
              <p className={classes.indentP}>{image.intro}</p>
              <hr/>
              <p className={classes.articleFaP}><span className={classNames(classes.articleFa,'fa fa-eye')}> 1234</span><span className={classNames(classes.articleFa,'fa fa-commenting')}> 324</span><span className={classNames(classes.articleFa,'fa fa-heart')}> 556</span><span className={classNames(classes.articleFa,'fa fa-share-alt')}> 134</span></p>
              </div>
              </Grid>
            ))
          }
        </Grid>
      }
      {value === 'hot' && <Grid container spacing={24} style={{width: '100%', overflowX: 'hidden',overflowY: 'scroll',margin: 0,marginBottom: 6}}>
        <Grid 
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
                  <Avatar aria-label="Recipe" className={classes.avatar} style={{background:'#ff6700'}}>1</Avatar>
                }
                title="Shrimp and Chorizo Paella"
                subheader="September 14, 2016"
              />
              <CardMedia
                className={classes.media}
                image="static/images/plant.jpg"
                title="Paella dish"
              />
              <CardContent className={classes.cardHeader}>
                <Typography variant="body2" color="textSecondary" component="p">
                  This impressive paella is a perfect party dish and a fun meal to cook together with your
                  guests. Add 1 cup of frozen peas along with the mussels, if you like.
                </Typography>
              </CardContent>
              <CardActions className={classes.cardAction}>
                <IconButton aria-label="Add to favorites" className={classes.fa16}>
                  <span className="fa fa-eye">12312</span>
                </IconButton>
                <IconButton aria-label="Share" className={classes.fa16}>
                  <span className="fa fa-commenting">564</span>
                </IconButton>
                <IconButton aria-label="Share" className={classes.fa16}>
                  <span className="fa fa-heart">664</span>
                </IconButton>
                <IconButton aria-label="Share" className={classes.fa16}>
                  <span className="fa fa-share-alt">541</span>
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
          <Grid 
          className={classes.image}
          style={{
            width: '42%',
            margin: '6px 4%',
          }}
        >
          <Card style={{padding: 8}}>
              <CardHeader
                className={classes.cardHeader}
                avatar={<Avatar aria-label="Recipe" className={classes.avatar} style={{background:'#d66c65'}}>2</Avatar>}
                title="Shrimp and Chorizo Paella"
                subheader="September 14, 2016"
              />
              <CardMedia
                className={classes.media}
                image="static/images/hats.jpg"
                title="Paella dish"
              />
              <CardContent className={classes.cardHeader}>
                <Typography variant="body2" color="textSecondary" component="p">
                  This impressive paella is a perfect party dish and a fun meal to cook together with your
                  guests. Add 1 cup of frozen peas along with the mussels, if you like.
                </Typography>
              </CardContent>
              <CardActions className={classes.cardAction}>
                <IconButton aria-label="Add to favorites" className={classes.fa16}>
                  <span className="fa fa-eye">12312</span>
                </IconButton>
                <IconButton aria-label="Share" className={classes.fa16}>
                  <span className="fa fa-commenting">564</span>
                </IconButton>
                <IconButton aria-label="Share" className={classes.fa16}>
                  <span className="fa fa-heart">664</span>
                </IconButton>
                <IconButton aria-label="Share" className={classes.fa16}>
                  <span className="fa fa-share-alt">541</span>
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
          <Grid 
            className={classes.image}
            style={{
              width: '42%',
              margin: '6px 4%',
            }}
          >
          <Card style={{padding: 8}}>
              <CardHeader
                className={classes.cardHeader}
                avatar={<Avatar aria-label="Recipe" className={classes.avatar} style={{background:'rgb(128, 85, 82)'}}>3</Avatar>}
                title="Shrimp and Chorizo Paella"
                subheader="September 14, 2016"
              />
              <CardMedia
                className={classes.media}
                image="static/images/hats.jpg"
                title="Paella dish"
              />
              <CardContent className={classes.cardHeader}>
                <Typography variant="body2" color="textSecondary" component="p">
                  This impressive paella is a perfect party dish and a fun meal to cook together with your
                  guests. Add 1 cup of frozen peas along with the mussels, if you like.
                </Typography>
              </CardContent>
              <CardActions className={classes.cardAction}>
                <IconButton aria-label="Add to favorites" className={classes.fa16}>
                  <span className="fa fa-eye">12312</span>
                </IconButton>
                <IconButton aria-label="Share" className={classes.fa16}>
                  <span className="fa fa-commenting">564</span>
                </IconButton>
                <IconButton aria-label="Share" className={classes.fa16}>
                  <span className="fa fa-heart">664</span>
                </IconButton>
                <IconButton aria-label="Share" className={classes.fa16}>
                  <span className="fa fa-share-alt">541</span>
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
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
    </div>
    );
  }
}

HomePage.propTypes = {
  classes: PropTypes.object,
  history: PropTypes.object,
  getLeads: PropTypes.func.isRequired,
}

HomePage.defaultProps = {
  data: {},
}

function mapStateToProps(state) {
  return {
    isAuthenticated: state.auth.isAuthenticated,
  }
}

const Home = connect(mapStateToProps,{getLeads})(HomePage)

export default withStyles(styles, { withTheme: true })(Home)
