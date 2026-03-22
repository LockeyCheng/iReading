import React, { Component } from "react";
import { withStyles } from '@material-ui/core/styles';
import { Link, Redirect } from "react-router-dom";
import { connect } from "react-redux";
import PropTypes from "prop-types";
import { login, register, modifyUser, displayMsg } from '../actions'
import Button from '@material-ui/core/Button'
import { NavLink } from 'react-router-dom'
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import FormHelperText from '@material-ui/core/FormHelperText'
import FormControl from '@material-ui/core/FormControl'
import ChevronRight from '@material-ui/icons/ChevronRight'
import Input from '@material-ui/core/Input'
import InputLabel from '@material-ui/core/InputLabel'
import VisibilityOff from '@material-ui/icons/VisibilityOff'
import Visibility from '@material-ui/icons/Visibility'
import { Grid, Paper, Grow } from '@material-ui/core'
import Checkbox from '@material-ui/core/Checkbox';
import FormGroup from '@material-ui/core/FormGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Favorite from '@material-ui/icons/Favorite';
import FavoriteBorder from '@material-ui/icons/FavoriteBorder';
import NavigateNext from '@material-ui/icons/NavigateNext';
import cookie from 'react-cookies'

const styles = theme => ({
  root: {
    width: '100%',
  },
  appBar:{
    background: '#4c3c67',
  },
  submitBtn: {
    backgroundColor: '#2e3033',
    color: '#fff'
  },
  paperPlain:{
    background: 'transparent',
    boxShadow: 'none'
  }
})

const interestsAll = ['IT','Economy','Tourism','Sports','Movie','Animation','Music','Game','Politics','Military']
export class AuthPage extends Component {
  state = {
    username: "",
    email: "",
    password: "",
    password2: "",
    pwdShow: false,
    Err: [],
    opType: 'login',
    interests: [],
    org: 'PayPal'
  };

  componentWillMount(){
    cookie.remove('credentials', {
      path: '/',
      maxAge: 60 * 60 * 24,
    })
  }

  componentDidUpdate() {

    if (JSON.stringify(this.props.loginRet) !== '{}' && this.props.loginRet.code === 0) {
      const { from } = this.props.location.state || { from: { pathname: '/' } }
      this.props.displayMsg("ok:用户登陆成功")
      setTimeout(()=>{
        this.props.history.push(from)
      },3000)
    }
    if(this.props.loginRet.code && this.props.loginRet.code !== 0){
      this.props.displayMsg("err:用户名或者密码错误")
    }
    if(JSON.stringify(this.props.registerRet) !== '{}' && this.props.registerRet.code ===0){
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
      if(opType !== 'login'){
        try{
          let mailParts = email.split('@')
          if(mailParts.length !== 2 || mailParts[0].length < 4 || !['paypal.com','gmail.com', 'yahoo.com','msn.com','hotmail.com','qq.com','163.com','163.net','yeah'].includes(mailParts[1])){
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
        const newUser = {
          name:username,
          username,
          password,
          email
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

  handleUserMod = e =>{
    let orgs = this.props.registerRet.user_claims.org
    orgs[this.state.org] = true
    let data={
      org: orgs,
      interests: this.state.interests,
      id: this.props.registerRet.user_claims.id
    }
    this.props.modifyUser(data)
    this.props.history.push('/home')
  }

  render() {
    let { classes, loginRet, registerRet} = this.props
    let { username, email, password, password2, pwdShow, Err, opType, interests, org } = this.state;
    let extraIn = registerRet && registerRet.code === 0 ? true :false
    var csrfToken = "{{ csrf_token }}";
    return (
      <div className="col-md-12 m-auto">
      <AppBar position="static" className={classes.appBar}>
            <Toolbar style={{minHeight:'56px'}}>
            <Typography variant="h6" style={{width: '100%',textAlign:'center',color:'#fff'}}>
                {opType === "register"? 'Register':'Login'}
              </Typography>
            </Toolbar>
          </AppBar>
        <div className="card-body">
          <Grid
              container
              spacing={24}
              direction="row"
              justify="center"
              alignItems="center"
            >
            <Grid item>
            <Paper className={classes.paperPlain}>
            {!extraIn &&<div>
                <FormControl margin="normal" fullWidth error={Err.includes('username')}>
                  <InputLabel htmlFor="username">Username</InputLabel>
                  <Input
                    name="username"
                    value={username}
                    onChange={this.onChange}
                    autoFocus
                  />
                  {Err.includes('username') && <FormHelperText>Invalid Username[无效用户名]</FormHelperText>}
                </FormControl>

                {opType === "register" && <FormControl margin="normal" fullWidth error={Err.includes('email')}>
                  <InputLabel htmlFor="email">Email</InputLabel>
                  <Input
                    name="email"
                    value={email}
                    onChange={this.onChange}
                  />
                  {Err.includes('email') && <FormHelperText>Invalid Email Address[无效邮箱地址]</FormHelperText>}
                </FormControl>}

                <FormControl margin="normal" fullWidth error={Err.includes('password')}>
                  <InputLabel htmlFor="password">Password</InputLabel>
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
                  <InputLabel htmlFor="password2">Confirm Password</InputLabel>
                  <Input
                    name="password2"
                    type={pwdShow ? 'text' : 'password'}
                    value={password2}
                    onChange={this.onChange}
                  />
                  {Err.includes('password2') && <FormHelperText>Password Not Match[密码不匹配]</FormHelperText>}
                </FormControl>
              }
              <p style={{padding: '12px 0'}}>
              <Button
                className={classes.submitBtn}
                fullWidth
                component='span'
                disabled={Err.includes('username') || Err.includes('password') || !username || !password}
                variant="contained"
                onClick={this.submitAuth}
                >
                 Submit
              </Button>
              </p>
              <p style={{padding: 8, textAlign: 'center'}}>
                <Button
                size="small"
                component='span'
                style={{borderBottom: 'solid 1px #c4a3d8'}}
                onClick={this.handleOpType}
                >{opType === "login" ? 'To Register' : 'To Login'}<ChevronRight/>
              </Button>
              </p>
              </div> }
              <Grow
                in={extraIn}
                style={{ transformOrigin: '10 0 0' }}
                {...(extraIn ? { timeout: 1200 } : {})}
              ><div>
                <Grid>
                  <FormControl margin="normal" fullWidth>
                    <InputLabel htmlFor="password">Please Input Your organization:</InputLabel>
                    <Input
                      name="org"
                      value={org}
                      onChange={this.onChange}
                    />
                  </FormControl>
                </Grid>
                <Grid>
                <p style={{padding: '12px 0'}}>
                  Please select what you like:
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
                onClick={this.handleUserMod}
                >To Home <NavigateNext/>
              </Button>
              </p>
              </div>
            </Grow>
              </Paper>
              </Grid>
          </Grid>
        </div>
      </div>
    );
  }
}

AuthPage.propTypes = {
  classes: PropTypes.object,
  login: PropTypes.func.isRequired,
  register: PropTypes.func.isRequired,
  location: PropTypes.object,
  loginRet: PropTypes.object,
  registerRet: PropTypes.object,
  modUserRet: PropTypes.object,
  modifyUser: PropTypes.func.isRequired,
  displayMsg: PropTypes.func.isRequired,
}

AuthPage.defaultProps = {
  loginRet: {},
  registerRet: {},
  modUserRet: {},
}

const mapStateToProps = state => ({
  loginRet: state.login.loginRet,
  registerRet: state.register.registerRet,
  modUserRet: state.modUser.modUserRet,
});

const Login = connect(mapStateToProps,{ login, register, modifyUser, displayMsg })(AuthPage)
export default withStyles(styles)(Login);