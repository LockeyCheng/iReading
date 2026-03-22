import React, { Component } from "react";
import { connect } from "react-redux";
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import Grid from '@material-ui/core/Grid'
import BlurLinear from '@material-ui/icons/BlurLinear';
import Receipt from '@material-ui/icons/Receipt';
import SelectAll from '@material-ui/icons/SelectAll';
import SwipeableViews from 'react-swipeable-views'
import CancelOutlined from '@material-ui/icons/CancelOutlined'
import { green } from '@material-ui/core/colors';
import Radio from '@material-ui/core/Radio';
import CloseIcon from '@material-ui/icons/Close';
import { putMywordsAct, loadMywords, displayMsg, loginOpen } from '../actions'
import cookie from 'react-cookies'
const styles = theme => ({
  root: {
    width: '100%',
  },
  appBar:{
    background: '#4c3c67',
  },
  tabBar: {
    padding: '0',
  },
  reviewTab:{
    color:'#614a7b'
  },
  stepContentDiv: {
    width: '100%',
  },
  wDiv:{
    borderBottom:'solid 1px #e4e4e4',
    margin: 4,
  },
  wOrder:{
    color:'#6b4d79',
    background:'#6dd2e2',
    display: 'inline-block',
    width: 21,
    height: 21,
    margin: 4,
    textAlign: 'center',
    borderRadius: '50%',
  },
  word:{
    color: '#8e4e4e',
    margin: 4,
    fontSize: 18,
  },
  wPr:{
    padding: 6
  },
  pPr:{
    textIndent: 16
  },
  wCn:{
    marginTop: 6
  },
  wLv:{
    marginLeft: 9,
    background: '#5db79e',
    padding: 1,
    color: '#fff',
    borderRadius: 3,
    fontSize: 12
  },
  lvNo:{
    display: 'inline-block',
    width: 23,
    height: 30,
    background: '#70ccb2',
    textAlign: 'center',
    borderRadius: 12,
    margin: 4
  }
})

function TabContainer({ children, dir }) {
  return (
    <Typography component="div" dir={dir} style={{ padding: 9, width: '100%' }}>
      {children}
    </Typography>
  )
}

export class ReviewPage extends Component {
  constructor(props) {
    super(props)
    this.state = {
      tabVal: 0,
      userid: '',
      wordsDisplay: 10,
      selectedValue: 1,
      handleLv: false,
      myWords: false,
      modWord: '',
    }
  }

  componentWillMount(){
    
    if(localStorage.userId){
      let userid = localStorage.userId
      this.setState({
        userid: userid
      })
      if(!this.props.myWordsRet.code){
        this.props.loadMywords(userid)
      }
    }
  }

  onChange = e => this.setState({ [e.target.name]: e.target.value });

  handleChangeTab = (event, tabVal) => {
    this.setState({ tabVal })
  }

  componentWillUnmount(){
    if(this.state.userid){
      let data = {
        userId: this.state.userid,
        details: this.state.myWords
      }
      this.props.putMywordsAct(data)
    }
  }

  componentDidUpdate(){
    if(this.props.myWordsRet.data && !this.state.myWords){
      let myWords = this.props.myWordsRet.data.details? JSON.parse(JSON.stringify(this.props.myWordsRet.data.details)):{}
      this.setState({myWords: myWords})
    }
  }

  playAudio = w => e => {
    var youdaoWordAudio = 'https://dict.youdao.com/dictvoice?audio='+w+'&type=1'
    var x = document.createElement("AUDIO");
    x.setAttribute("src", youdaoWordAudio);
    x.setAttribute("autoplay", "autoplay");
    document.getElementById('audioArea').innerHTML=x
  }

  handleLvChange = e => {
    if(!this.state.userid){
      if(!this.props.userInfoRet.data && this.props.loginRet.code !== 0 ){
        this.props.displayMsg("err:此操作仅限登陆用户")
        this.props.loginOpen(true)
        return false
      }
    }
    let lv = e.target.innerText*1
    let myWords = JSON.parse(JSON.stringify(this.state.myWords))
    myWords[this.state.modWord].lv = lv
    this.setState({selectedValue: lv, myWords: myWords})
  }

  handleLvNo  = w => e => {
    if(w){
      let myWords = this.state.myWords
      let lv = myWords[w].lv*1
      this.setState({selectedValue:lv,modWord:w,handleLv:true})
    }else{
      this.setState({handleLv: false})
    }
  }

  render() {
    const { theme, classes} = this.props
    let { tabVal, selectedValue, handleLv, myWords } = this.state
    myWords = myWords ? myWords : {}
    if(!myWords && this.props.myWordsRet.data){
      myWords = this.props.myWordsRet.data.details? this.props.myWordsRet.data.details:{}
    }
    return (
      <div className="col-md-12 m-auto">
      <AppBar position="static" className={classes.appBar} style={{position:'fixed'}}>
            <Toolbar style={{minHeight:'56px'}}>
            <Typography variant="h6" style={{width: '100%',textAlign:'center',color:'#fff'}}>
                {handleLv ? <p>熟悉度： 
                <span className={classes.lvNo} onClick={this.handleLvChange} style={{color: selectedValue === 1? '#e46114':'#fff'}}>1</span>
                <span className={classes.lvNo} onClick={this.handleLvChange} style={{color: selectedValue === 2? '#e46114':'#fff'}}>2</span>
                <span className={classes.lvNo} onClick={this.handleLvChange} style={{color: selectedValue === 3? '#e46114':'#fff'}}>3</span>
                <span className={classes.lvNo} onClick={this.handleLvChange} style={{color: selectedValue === 4? '#e46114':'#fff'}}>4</span>
                <span className={classes.lvNo} onClick={this.handleLvChange} style={{color: selectedValue === 5? '#e46114':'#fff'}}>5</span>
                <CancelOutlined style={{marginLeft:8}} onClick={this.handleLvNo(false)}/>
                </p> : '温故知新'}
              </Typography>
            </Toolbar>
          </AppBar>
        <div className="card-body" style={{paddingTop: 50}}>
        <Tabs
        value={tabVal}
        onChange={this.handleChangeTab}
        variant="fullWidth"
        indicatorColor="primary"
        textColor="primary"
        aria-label="Icon label tabs example"
      >
        <Tab icon={<BlurLinear />} label="生词" component='span' className={classes.reviewTab}/>
        <Tab icon={<Receipt />} label="笔记" component='span' className={classes.reviewTab}/>
        <Tab icon={<SelectAll />} label="收藏" component='span' className={classes.reviewTab}/>
      </Tabs>
        <SwipeableViews className={classes.stepContentDiv} axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'} index={tabVal}>
          <TabContainer dir={theme.direction}>
          <Grid item xs={12}>
            {JSON.stringify(myWords) !== '{}' && <div>
              {Object.keys(myWords).map((item,idx)=>(
                <div key={idx} className={classes.wDiv}>
                <p><span className={classes.wOrder}>{idx+1}</span><span className={classes.word}>{item}</span><span className={classes.wLv} onClick={this.handleLvNo(item)}>{'Lv'+myWords[item].lv}</span><span onClick={this.playAudio(item)} className='fa fa-volume-up' style={{color:"#3aaf9f",position:'absolute',right:12,marginTop:6}}></span></p>
                <p className={classes.pPr}>
                  {myWords[item].pr[0] && <span className={classes.wPr}>{myWords[item].pr[0].includes('英') ? myWords[item].pr[0]:'英'+myWords[item].pr[0]}</span>}
                  {myWords[item].pr[1] && <span className={classes.wPr}>{myWords[item].pr[1].includes('美') ? myWords[item].pr[1]:' 美'+myWords[item].pr[1]}</span>}
                </p>
                <ol className={classes.wCn}>
                  {myWords[item].cn.map((w,i)=>(
                    <li key={i}>{w}</li>
                  ))}
                </ol>
                </div>
              ))}
            </div>}
          </Grid>
          
          </TabContainer>
          <TabContainer dir={theme.direction}>
          <p>notes</p>
          </TabContainer>
          <TabContainer dir={theme.direction}>
          <p>stores</p>
          </TabContainer>
        </SwipeableViews>
        </div>
      </div>
    );
  }
}

ReviewPage.propTypes = {
  classes: PropTypes.object,
  theme:PropTypes.object.isRequired,
  history: PropTypes.object,
  loadMywords: PropTypes.func.isRequired,
  putMywordsAct: PropTypes.func.isRequired,
  loginOpen: PropTypes.func,
  myWordsRet: PropTypes.object,
  displayMsg: PropTypes.func,
}

ReviewPage.defaultProps = {
  data: {},
  myWordsRet: {},
}

function mapStateToProps(state) {
  return {
    myWordsRet: state.mywords.myWordsRet,
  }
}

const Review = connect(mapStateToProps,{loadMywords, putMywordsAct, displayMsg, loginOpen,})(ReviewPage)

export default withStyles(styles, { withTheme: true })(Review)