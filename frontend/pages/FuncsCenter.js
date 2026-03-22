import React, { Component } from "react";
import { connect } from "react-redux";
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import BottomNavigation from '@material-ui/core/BottomNavigation'
import BottomNavigationAction from '@material-ui/core/BottomNavigationAction';
import GridList from '@material-ui/core/GridList';
import Star from '@material-ui/icons/Star'
import SettingsInputAntenna from '@material-ui/icons/SettingsInputAntenna'
import BlurLinear from '@material-ui/icons/BlurLinear';
import LineStyle from '@material-ui/icons/LineStyle'
import TextField from '@material-ui/core/TextField'
import Divider from '@material-ui/core/Divider'
import Tooltip from '@material-ui/core/Tooltip'
import Button from '@material-ui/core/Button'

import {
  lookupWordAct,
  postDictAct,
  putDictAct,
  displayMsg,
} from '../actions'

const styles = theme => ({
  root: {
    width: '100%',
  },
  appBar:{
    background: '#4c3c67',
  },
  gridListDiv:{
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    overflow: 'hidden',
  },
  gridList: {
    flexWrap: 'nowrap',
    transform: 'translateZ(0)',
  },
  submitBtn:{
    backgroundColor: '#4c3b67',
    color: '#fff',
    marginTop: 16,
  }
})

export class FuncsCenter extends Component {
  constructor(props) {
    super(props)
    this.state = {
      value: 'dict',
      dictkey: '',
      worPhrase:'',
      oping: false,
    }
  }

  handleChangeNav = (event, value) => {
    this.setState({ value });
  };

  componentDidUpdate(){
    let oping = this.state.oping
    if(this.props.postDictRet.code && oping){
      if(this.props.postDictRet.code === 0){
        this.props.displayMsg("ok:操作成功")
      }else{
        this.props.displayMsg("err:操作失败，"+this.props.postDictRet.message)
      }
      this.setState({oping:false})
    }
    if(JSON.stringify(this.props.putDictRet) !== '{}' && oping){
      if(this.props.putDictRet.code === 0){
        this.props.displayMsg("ok:操作成功")
      }else{
        this.props.displayMsg("err:操作失败，"+this.props.putDictRet.message)
      }
      this.setState({oping:false})
    }
  }

  onChange = e => this.setState({ [e.target.name]: e.target.value });

  postOrPutDict = e =>{
    let dictkey = this.state.dictkey
    let dictStr  =this.state.worPhrase
    let data={}
    let arr = dictStr.split('\n')
    let details = {}
    if(dictkey.split(' ').length > 1 || dictkey.includes('-')){
      let tmp = dictkey.toLowerCase()
      tmp = tmp.replace('-','_').split(' ').join('_')
      data['phrase'] = tmp
      details={eg2:[],ex:[],st:[]}
      for(let i in arr){
        let item = arr[i]
        if(item.includes('eg:')){
          item = item.slice(3)
          let sp = item.lastIndexOf(',')
          let eg = [item.slice(0,sp),item.slice(sp+1)]
          details.eg2.push(eg)
          continue
        }
        if(item.includes('ex:')){
          item = item.slice(3)
          details.ex.push(item)
          continue
        }
        if(item.includes('st:')){
          item = item.slice(3)
          details.st.push(item)
          continue
        }
      }
      data.details = details
    }else{
      data['word'] = dictkey
      details={pron:{},eg2:[],ex:[],wp:[],st:[]}
      for(let i in arr){
        let item = arr[i]
        if(item.includes('pam:')){
          details.pron.pam = item.slice(4)
          continue
        }
        if(item.includes('peg:')){
          details.pron.peg = item.slice(4)
          continue
        }
        if(item.includes('eg:')){
          item = item.slice(3)
          let sp = item.lastIndexOf(',')
          let eg = [item.slice(0,sp),item.slice(sp+1)]
          details.eg2.push(eg)
          continue
        }
        if(item.includes('ex:')){
          item = item.slice(3)
          details.ex.push(item)
          continue
        }
        if(item.includes('wp:')){
          item = item.slice(3)
          details.wp.push(item)
          continue
        }
        if(item.includes('st:')){
          item = item.slice(3)
          details.st.push(item)
          continue
        }
      }
      
      data.details = details
    }
    this.setState({oping:true})
    if(this.props.wordLookupRet.details){
      this.props.putDictAct(data)
    }else{
      this.props.postDictAct(data)
    }
  }

  checkExist = e =>{
    let val = e.target.value.toLowerCase()
    val = val.replace('-','_')
    val = val.split(' ').join('_')
    this.props.lookupWordAct(val)
  }

  render() {
    const { classes, wordLookupRet} = this.props
    const { value, worPhrase, dictkey } = this.state
    let oldDetails = ''
    if(wordLookupRet.details){
      let wordDict = wordLookupRet.details
      if(wordDict.pron){
        if(wordDict.pron.pam){
          oldDetails = 'pam:'+wordDict.pron.pam+'\n'
        }
        if(wordDict.pron.peg){
          oldDetails = oldDetails+'peg:'+wordDict.pron.peg+'\n'
        }
      }
      oldDetails = wordDict.ex.length > 0 ? oldDetails+'ex:'+wordDict.ex.join('\neg:')+'\n' : oldDetails
      oldDetails = wordDict.eg2.length > 0 ? oldDetails+'eg:'+wordDict.eg2.join('\neg:')+'\n' : oldDetails
      if(JSON.stringify(wordDict.wp) !== '{}'){
        let wps = ''
        for(let p in wordDict.wp){
          wps += 'wp:'+p+ wordDict.wp[p]+'\n'
        }
        oldDetails += wps
      }
    }
    
    return (
      <div className="col-md-12 m-auto">
        <AppBar position="static" className={classes.appBar}>
          <Toolbar style={{minHeight:'56px'}}>
          <Typography variant="h6" style={{width: '100%',textAlign:'center',color:'#fff'}}>功能中心</Typography>
          </Toolbar>
        </AppBar>
        <div className="card-body">
          <div className={classes.gridListDiv} style={{width: '100%',height: 60}}>
            <GridList className={classes.gridList} cols={2.5} style={{width: '100%'}}>
              <BottomNavigation
                value={value}
                onChange={this.handleChangeNav}
                showLabels
                style={{width: '139%',height: 67, background: 'transparent'}}
              >
                <BottomNavigationAction label="字典"  component="span" value="dict" icon={<BlurLinear />} />
              </BottomNavigation>
            </GridList>
          </div>
          <Divider style={{marginBottom:16,backgroundColor:'#efefef'}}/>
          {value === 'dict' &&<div>
            <TextField
              label="单词或短语"
              onChange={this.onChange}
              onBlur={this.checkExist}
              name="dictkey"
              value={dictkey}
              InputLabelProps={{
                shrink: true,
              }}
              fullWidth
              variant="outlined"
            />
            <TextField
            style={{marginTop:12}}
            label="详解"
            onChange={this.onChange}
            name="worPhrase"
            value={worPhrase ||  oldDetails}
            multiline
            InputLabelProps={{
              shrink: true,
            }}
            fullWidth
            rows={10}
            variant="outlined"
          />
          { dictkey.length > 1 && worPhrase.length > 8 && <Button
                variant="outlined"
                className={classes.submitBtn}
                fullWidth
                component='span'
                onClick={this.postOrPutDict}
                >
                 提交
          </Button>}</div>
          }
        </div>
      </div>
    );
  }
}

FuncsCenter.propTypes = {
  classes: PropTypes.object,
  history: PropTypes.object,
  lookupWordAct: PropTypes.func.isRequired,
  postDictAct: PropTypes.func.isRequired,
  putDictAct: PropTypes.func.isRequired,
  displayMsg: PropTypes.func.isRequired,
  wordLookupRet: PropTypes.object,
  postDictRet:PropTypes.object,
  putDictRet:PropTypes.object,
}

FuncsCenter.defaultProps = {
  wordLookupRet: {},
  postDictRet:{},
  putDictRet:{}
}

function mapStateToProps(state) {
  return {
    wordLookupRet: state.lookupWord.wordLookupRet,
    postDictRet: state.postDict.postDictRet,
    putDictRet: state.putDict.putDictRet,
  }
}

const FuncsCenterPage = connect(mapStateToProps,{
  lookupWordAct,
  postDictAct,
  displayMsg,
  putDictAct})(FuncsCenter)

export default withStyles(styles, { withTheme: true })(FuncsCenterPage)
