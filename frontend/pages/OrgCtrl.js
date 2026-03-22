import React, { Component } from "react";
import { connect } from "react-redux";
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';

import { NavLink } from 'react-router-dom'

import {
  Grid,
  Typography,
  Toolbar,
  AppBar,
  Fab,
  FormControlLabel,
  Switch,
  InputLabel,
  Input,
  FormControl,
  Divider,
  Avatar,
  Button,
}from '@material-ui/core'
import CloudUploadOutlined from '@material-ui/icons/CloudUploadOutlined'
import AddIcon from '@material-ui/icons/Add'
import {displayMsg, upFile, newOrg } from "../actions";

const styles = theme => ({
  root: {
    width: '100%',
    flexGrow: 1,
  },
  appBar:{
    background: '#4c3c67',
  },
  paper: {
    padding: theme.spacing.unit,
    textAlign: 'center',
  },
  item1Outer: {
    width: '100%',
  },
  inlineAvatar:{
    display:'inline-flex'
  },
  hisDiv:{
    padding: '8px 0'
  },
  artHisTitle:{
    fontSize: '1.15em'
  },
  artAvart: {
    margin: 10,
    background:'#946767'
  },
  uploadDiv:{
    position: 'absolute',
    right: 23,
    marginTop: -56,
  }
})

const GreenSwitch = withStyles({
  switchBase: {
    color: '#d0d0d0',
    '&$checked': {
      color: '#4cec94',
    },
  },
  checked: {},
})(Switch);

const todayTm = (new Date).getTime()
export class OrgCtrlPage extends Component {
  constructor(props) {
    super(props)
    this.state = {
      canRequestIn: true,
      orgName: 'test',
      la: 'test',
      owners: [],
      orgDesc: 'test',
      orgMems: 'test',
      contactNos: 'test',
      contactMails: 'test',
      tmpAdmin: '',
    }
  }
  componentWillMount(){
   if(!localStorage.userId){
    this.props.history.push('/home')
   }
  }

  componentDidUpdate(){
    if(this.props.postOrgRet.code){
      if(this.props.postOrgRet.code === 0){
        this.props.displayMsg(`ok:组织 [${this.state.orgName}] 创建成功!`)
      }else{
        this.props.displayMsg(`err:${this.props.postOrgRet.message}!`)
      }
    }
  }

  onChange = e => {
    let name = e.target.name
    this.setState({ [name]: e.target.value })
    if(name === 'contactMails'){
      this.setState({
        tmpAdmin: localStorage.userId+','+this.props.userInfoRet.data.username+','+this.props.userInfoRet.data.email,
      })
    }
  }

  handleCheckboxChange = name => event => {
    this.setState({ [name]: event.target.checked })
  }

  handleUploadOrgAvatar = event => {
    if(!this.state.orgName){
      this.props.displayMsg("err:请填写组织名称之后再进行此操作!")
      return false
    }
    const selectedFile = event.target.files[0]
    if(!selectedFile.type.includes('image')){
      this.props.displayMsg("err: 请选择图片进行上传!")
      return false
    }
    let fileSize = (selectedFile.size / 1024 / 1024).toFixed(4)
    if(fileSize >= 2){
      this.props.displayMsg("err:图片大小超过限制!")
      return false
    }
    let data = new FormData()
    let fileName = selectedFile.name
    this.setState({
      la: fileName
    })
    data.append('file', selectedFile, todayTm+fileName.substr(fileName.lastIndexOf('.')))
    let postData ={
      data: data,
      type: 'orgAvatar'
    }
    this.props.upFile(postData)
  }

  addAdmins = () =>{
    let ta = this.state.tmpAdmin
    if(!ta || !ta.includes(',') || ta.split(',').length !== 3 || ta.split(',')[0].length !== 24){
      this.props.displayMsg("err:请按格式输入管理员信息!")
    }else{
      this.setState({
        owners: [...this.state.owners, ta],
        tmpAdmin: ''
      })
    }
  }

  cereateOrg =() =>{
    let avatar = this.props.upFileRet.data ? this.props.upFileRet.data.savePath : ''
    let adms = {}
    let owners = this.state.owners
    if(owners.length >0){
      owners.forEach(i=>{
        let infos = i.split(',')
        adms[infos[0]] = [infos[1],infos[2],todayTm]
      })
    }else{
      adms[localStorage.userId] = [this.props.userInfoRet.data.username,this.props.userInfoRet.data.email,todayTm]
    }
    let data={
      creator: this.props.userInfoRet.data.username+'_'+localStorage.userId,
      avatar: avatar,
      orgName: this.state.orgName,
      owners: adms,
      orgDesc: this.state.orgDesc,
      contactNos: this.state.contactNos,
      contactMails: this.state.contactMails,
      canRequestIn: this.state.canRequestIn,
    }
    this.props.newOrg(data)
  }

  render() {
    const { classes, postOrgRet, userInfoRet} = this.props
    const ownedOrg = userInfoRet.data ? userInfoRet.data.ownedOrg.name : false
    const { canRequestIn, orgName, orgDesc, contactNos, contactMails, tmpAdmin, owners,la} = this.state
    return (
      <div className="col-md-12 m-auto">
      <AppBar position="static" className={classes.appBar}>
            <Toolbar style={{minHeight:'56px'}}>
            <Typography variant="h6" style={{width: '100%',textAlign:'center',color:'#fff'}}>创组织
              </Typography>
            </Toolbar>
          </AppBar>
        <div className="card-body">
        {ownedOrg && <div>
          { !userInfoRet.data.ownedOrg.status && <Button variant="outlined" fullWidth style={{textTransform:'none',backgroundColor:'#ff7d4c',color:'#fff',fontSize: 16}}>[ {userInfoRet.data.ownedOrg.name} ] 等待审核</Button>}
        </div>}
        { !ownedOrg && <div>
        <div style={{textAlign:'center',marginTop: -8}}>
        <FormControl component="fieldset">
          <FormControlLabel
            control={
              <GreenSwitch
                checked={canRequestIn}
                onChange={this.handleCheckboxChange('canRequestIn')}
                className={classes.switch}
              />
            }
            label={'允许个人申请加入'}
          />
        </FormControl>
        </div>
        <Grid style={{marginTop: -16}}>
          <FormControl margin="normal" fullWidth required>
            <InputLabel htmlFor="orgName">组织名称</InputLabel>
            <Input
              name="orgName"
              value={orgName}
              onChange={this.onChange}
            />
          </FormControl>
        </Grid>
        {orgName && <Grid>
          <FormControl margin="normal" fullWidth required>
            <InputLabel htmlFor="orgDesc">简介</InputLabel>
            <Input
              name="orgDesc"
              value={orgDesc}
              onChange={this.onChange}
            />
          </FormControl>
        </Grid>}
        {orgName.length > 2 && <Grid>
          <FormControl margin="normal" fullWidth>
            <InputLabel htmlFor="la">海报</InputLabel>
            <Input
              name="la"
              value={la}
              disabled
            />
          </FormControl>
          <div className={classes.uploadDiv}>
                <input
                  accept="image/png, image/jpeg, image/jpg"
                  style={{display: 'none'}}
                  name="uploadOrgAvatrars"
                  id="uploadOrgAvatrars"
                  onChange={this.handleUploadOrgAvatar}
                  type="file"
                />
                <label htmlFor="uploadOrgAvatrars">
                <Fab variant="round" size="small" title="Upload" component="span" color="primary" style={{color:'#fff',margin:3}}> 
                    <CloudUploadOutlined/>
                </Fab>
                </label>
                </div>
        </Grid>}
        
        {orgDesc && <Grid>
          <FormControl margin="normal" fullWidth required>
            <InputLabel htmlFor="contactNos">联系电话（多个请用逗号分割）</InputLabel>
            <Input
              name="contactNos"
              value={contactNos}
              onChange={this.onChange}
            />
          </FormControl>
        </Grid>}
        {contactNos && <Grid>
          <FormControl margin="normal" fullWidth required>
            <InputLabel htmlFor="contactMails">联系邮箱（多个请用逗号分割）</InputLabel>
            <Input
              name="contactMails"
              value={contactMails}
              onChange={this.onChange}
            />
          </FormControl>
        </Grid>}
        {contactMails && <Grid>
          <FormControl margin="normal" fullWidth>
            <InputLabel htmlFor="tmpAdmin">管理员（格式为：用户名，联系方式）</InputLabel>
            <Input
              name="tmpAdmin"
              value={tmpAdmin}
              onChange={this.onChange}
            />
          </FormControl>
          <div className={classes.uploadDiv}>
            <Fab variant="round" size="small" component="span" color="primary" style={{color:'#fff',margin:3}} onClick={this.addAdmins}> 
                <AddIcon/>
            </Fab>
          </div>
        </Grid>}
        {owners.length >0 && <Grid>
          {owners.map((o,i)=>(
            <Typography key={i}>{o}</Typography>
          ))}
        </Grid>}

        <Divider style={{margin: 16, background:'#e8e8e8'}}/>
        {contactMails && <Typography paragraph>
          <Button
                variant="outlined"
                fullWidth
                disabled={postOrgRet.code === 0}
                onClick={this.cereateOrg}
                >
                 {postOrgRet.code === 0 ? '申请提交成功，请等待审核通过':'提交申请'}
          </Button>
          </Typography>}
        </div>}
        </div>
      </div>
    );
  }
}

OrgCtrlPage.propTypes = {
  classes: PropTypes.object,
  history: PropTypes.object,
  displayMsg: PropTypes.func.isRequired,
  upFile: PropTypes.func.isRequired,
  newOrg: PropTypes.func.isRequired,
  userInfoRet: PropTypes.object,
  upFileRet: PropTypes.object,
  postOrgRet: PropTypes.object,
}

OrgCtrlPage.defaultProps = {
  upFileRet: {},
  userInfoRet:{},
  postOrgRet:{},
}

function mapStateToProps(state) {
  return {
    upFileRet: state.upFile.upFileRet,
    userInfoRet: state.userInfo.userInfoRet,
    postOrgRet: state.postOrg.postOrgRet
  }
}

const OrgCtrlPageOut = connect(mapStateToProps,{displayMsg, upFile, newOrg})(OrgCtrlPage)

export default withStyles(styles, { withTheme: true })(OrgCtrlPageOut)
