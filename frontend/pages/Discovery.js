import React, { Component } from "react";
import { connect } from "react-redux";
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';

const styles = theme => ({
  root: {
    width: '100%',
  },
  appBar:{
    background: '#4c3c67',
  },
})

export class DiscoveryPage extends Component {
  constructor(props) {
    super(props)
    this.state = {
    }
  }

  onChange = e => this.setState({ [e.target.name]: e.target.value });

  render() {
    const { classes} = this.props
    return (
      <div className="col-md-12 m-auto">
      <AppBar position="static" className={classes.appBar}>
            <Toolbar style={{minHeight:'56px'}}>
            <Typography variant="h6" style={{width: '100%',textAlign:'center',color:'#fff'}}>
                {'Discovery'}
              </Typography>
            </Toolbar>
          </AppBar>
        <div className="card-body">

        DiscoveryPage
        </div>
      </div>
    );
  }
}

DiscoveryPage.propTypes = {
  classes: PropTypes.object,
  history: PropTypes.object,
}

DiscoveryPage.defaultProps = {
  data: {},
}

function mapStateToProps(state) {
  return {
    isAuthenticated: state.auth.isAuthenticated,
  }
}

const Discovery = connect(mapStateToProps)(DiscoveryPage)

export default withStyles(styles, { withTheme: true })(Discovery)
