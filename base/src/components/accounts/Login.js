import React, { Component } from "react";
import { withStyles } from '@material-ui/core/styles';
import { Link, Redirect } from "react-router-dom";
import { connect } from "react-redux";
import PropTypes from "prop-types";
import { login, register } from "../../actions/auth";
import { getLeads } from '../../actions/utils'
import Button from '@material-ui/core/Button'
import { NavLink } from 'react-router-dom'
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';

const LoginPage = props => <NavLink to="/login" {...props} />
const RegisterPage = props => <NavLink to="/register" {...props} />
const styles = theme => ({
  root: {
    width: '100%',
  },
  appBar:{
    background: '#4c3c67',
  },
})
export class AuthPage extends Component {
  state = {
    username: "",
    email: "",
    password: "",
    password2: ""
  };

  static propTypes = {
    classes: PropTypes.object,
    login: PropTypes.func.isRequired,
    register: PropTypes.func.isRequired,
    getLeads: PropTypes.func.isRequired,
    isAuthenticated: PropTypes.bool,
    location: PropTypes.object,
  };

  componentDidUpdate() {
    if (this.props.isAuthenticated) {
      const { from } = this.props.location.state || { from: { pathname: '/' } }
      this.props.history.push(from)
    }
  }

  onSubmitLogin = e => {
    e.preventDefault();
    this.props.login(this.state.username, this.state.password);
  };
  
  onSubmitRegister = e => {
    e.preventDefault();
    const { username, email, password, password2 } = this.state;
    if (password !== password2) {
      alert("Passwords do not match")
    } else {
      const newUser = {
        name:username,
        username,
        password,
        email
      };
      this.props.register(newUser);
    }
  };

  onChange = e => this.setState({ [e.target.name]: e.target.value });

  render() {
    const { classes} = this.props
    let url = window.location.href
    let link = url.substr(url.lastIndexOf('/')+1)
    const { username, email, password, password2 } = this.state;
    return (

      <div className="col-md-12 m-auto">
      <AppBar position="static" className={classes.appBar}>
            <Toolbar style={{minHeight:'56px'}}>
            <Typography variant="h6" style={{width: '100%',textAlign:'center',color:'#fff'}}>
                {link === "register"? 'Register':'Login'}
              </Typography>
            </Toolbar>
          </AppBar>
        <div className="card-body">
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                className="form-control"
                name="username"
                onChange={this.onChange}
                value={username}
              />
            </div>
            
            {link === "register" && 
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                onChange={this.onChange}
                value={email}
              />
            </div>}


            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                name="password"
                onChange={this.onChange}
                value={password}
              />
            </div>
           
            {link === "login" &&  <div>
            <div className="form-group">
              <button type="submit" className="btn btn-primary" onClick={this.onSubmitLogin}>
                Login
              </button>
            </div>
            <p>
              Don't have an account?  
              <Button color="primary" variant="outlined" component={RegisterPage}>
              Register
              </Button>
            </p>
          </div>}

            {link === "register" &&  <div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                className="form-control"
                name="password2"
                onChange={this.onChange}
                value={password2}
              />
            </div>
            <div className="form-group">
              <button type="submit" className="btn btn-primary" onClick={this.onSubmitRegister}>
                Register
              </button>
            </div>
            <p>
              Already have an account?
              <Button color="primary" variant="outlined" component="span" component={LoginPage}>
              Login
              </Button>
            </p>
            </div>}
        </div>
      </div>
    );
  }
}

const mapStateToProps = state => ({
  isAuthenticated: state.auth.isAuthenticated
});

const Login = connect(mapStateToProps,{ login, register, getLeads })(AuthPage)
export default withStyles(styles)(Login);