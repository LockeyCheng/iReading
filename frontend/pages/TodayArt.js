import React, { Component } from "react";
import { connect } from "react-redux";
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import Typography from '@material-ui/core/Typography';
import Card from '@material-ui/core/Card';
import CardMedia from '@material-ui/core/CardMedia';
import CardContent from '@material-ui/core/CardContent';
import Avatar from '@material-ui/core/Avatar';
import Button from '@material-ui/core/Button'
import Divider from '@material-ui/core/Divider'
import CircularProgress from '@material-ui/core/CircularProgress';
import LinearProgress from '@material-ui/core/LinearProgress'
import { loadAllArts, getTodayArt } from '../actions'
const logoPath = 'static/images/test1.png'
const styles = theme => ({
  root: {
    width: '100%',
  },
  appBar:{
    background: '#4c3c67',
  },
  recMedia: {
    height: '64.5%',
  },
  logoDiv:{
    backgroundImage: `url(${logoPath})`,
    height: '16%',
    backgroundSize: '108% 121%',
  },
  orangeLogoAvatar: {
    margin: 10,
    color: '#fff',
    fontSize: '1.1em',
    backgroundColor: '#fb7044',
    display: 'inline-flex',
  },
})

const today = new Date()
let timer = null
export class MediaPage extends Component {
  constructor(props) {
    super(props)
    this.state = {
      redirectSecond: 40,
      randArt:false,
    }
  }

  componentWillMount(){
    if(!this.props.todayArtRet.data){
      this.props.getTodayArt()
    }
  }

  componentDidMount(){
      timer = setInterval(()=>{
        if(this.state.redirectSecond >= 90){
          clearInterval(timer)
          this.props.history.push('/home')
        }else{
          this.setState({
            redirectSecond: this.state.redirectSecond += 10
          })
        }
      },1000)
      if(!this.props.allArtsRet.data){
        this.props.loadAllArts()
      }
  }

  componentDidUpdate(){
    if(this.state.randArt === false && this.props.todayArtRet.data && this.props.todayArtRet.data.length >0){
      this.setState({
        randArt: Math.floor(Math.random() * Math.floor(this.props.todayArtRet.data.length))
      })
    }
  }

  onChange = e => this.setState({ [e.target.name]: e.target.value });

  toHome = () =>{
    clearInterval(timer)
    this.props.history.push('/home')
  }

  totodayArt = () =>{
    clearInterval(timer)
    let randArt = this.state.randArt
    let todayArtInfo = this.props.todayArtRet.data ? this.props.todayArtRet.data[randArt] : {}
    if(todayArtInfo.artId){
      this.props.history.push(`/article?id=${todayArtInfo.artId}`)
    }else{
      this.props.history.push('/home')
    }
  }

  render() {
    const { classes, todayArtRet} = this.props
    const { redirectSecond, randArt } = this.state
    let todayArtTmp = randArt !== false ? todayArtRet.data[randArt] : {}
    return (
      <div style={{padding: 0, position: 'absolute',height: '100%', width: '100%',zIndex: 118,background:'#fff'}}>
      {todayArtTmp && todayArtTmp.poster && <div style={{position:'absolute',top:6,width:'80%',color:'#fff'}}><Avatar className={classes.orangeLogoAvatar}>{today.getDate()+1}th</Avatar>易读英闻<span> • </span>今日精选</div>}
      {todayArtTmp && todayArtTmp.poster && <Card style={{padding: 0,height: '69%',boxShadow:'none',borderRadius: 0}}>
          <CardMedia
            className={classes.recMedia}
            image={todayArtTmp.poster || 'static/images/hats.jpg'}
            title="Paella dish"
          />
          <CardContent className={classes.cardHeader} style={{margin:9}} onClick={this.totodayArt}>
          <Typography component="h6" style={{fontSize: 17,paddingBottom:6,color:'#544f7b', textAlign:'center'}}>
              {todayArtTmp.title || '' }
            </Typography>
            <Typography color="textSecondary" component="p" style={{fontSize: 14, textIndent: 16}}>
              {todayArtTmp.desc ? todayArtTmp.desc.length <= 168 ? todayArtTmp.desc: todayArtTmp.desc.slice(0,todayArtTmp.desc.indexOf(' ',160))+'...' : ''}
            </Typography>
          </CardContent>
        </Card>}
        {(JSON.stringify(todayArtTmp) === '{}' || !todayArtTmp) && <div><img src="static/images/test1.png" style={{width:'100%',marginTop: '56%'}}/><LinearProgress style={{height: 2,color: '#ccffff'}}/></div>}
        <div style={{width: '100%',textAlign:'center',padding: '3%',marginTop: 16}}>
        <CircularProgress className={classes.progress} style={{color:'#b3ffe3'}} size={32} variant="static" value={redirectSecond} /><div style={{display: 'inline-block',marginLeft: -23}}>{10 - Math.ceil(redirectSecond/10)}s</div>
        <Button
            style={{margin:4,color:'#9f82ad'}}
            onClick={this.toHome}
            component='span'
          >
          后进入首页
          </Button>
        </div>
        {todayArtTmp && todayArtTmp.poster && <Divider style={{position:'absolute',width:'100%',bottom:'13%',backgroundColor:'#edf8f9'}}/>}
        {todayArtTmp && todayArtTmp.poster && <div className={classes.logoDiv}></div>}
        
        </div>
    );
  }
}

MediaPage.propTypes = {
  classes: PropTypes.object,
  history: PropTypes.object,
  loadAllArts: PropTypes.func.isRequired,
  getTodayArt: PropTypes.func.isRequired,
  todayArtRet: PropTypes.object,
  allArtsRet: PropTypes.object,
}

MediaPage.defaultProps = {
  data: {},
  todayArtRet: {},
  allArtsRet:{}
}

function mapStateToProps(state) {
  return {
    todayArtRet: state.todayArt.todayArtRet,
    allArtsRet: state.allArts.allArtsRet
  }
}

const TodayArt = connect(mapStateToProps,{loadAllArts, getTodayArt})(MediaPage)

export default withStyles(styles, { withTheme: true })(TodayArt)