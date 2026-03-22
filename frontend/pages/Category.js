import React from "react";
import { connect } from "react-redux";
import PropTypes from "prop-types";
import { withStyles } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
const styles = theme => ({
  root: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    overflow: 'hidden',
    backgroundColor: theme.palette.background.paper,
  },
  appBar:{
    background: '#4c3c67',
  },
})
class CategoryPage extends React.Component {
  constructor(props) {
    super(props)
    this.state = {

    }
  }

  onChange = e => this.setState({ [e.target.name]: e.target.value });

  render() {
    let url = window.location.href
    let type = url.substr(url.lastIndexOf('=')+1)
    const { classes} = this.props

    return (
      <div className="col-md-12 m-auto">
      <AppBar position="static" className={classes.appBar}>
            <Toolbar style={{minHeight:'56px'}}>
            <Typography variant="h6" style={{width: '100%',textAlign:'center',color:'#fff'}}>
                {type}
              </Typography>
            </Toolbar>
          </AppBar>
        <div className="card-body">

        CategoryPage
        </div>
      </div>
    );
  }
}

CategoryPage.propTypes = {
  classes: PropTypes.object,
}

CategoryPage.defaultProps = {
  data: {},
}

function mapStateToProps(state) {
  return {
    isAuthenticated: state.auth.isAuthenticated,
  }
}

const Cats = connect(mapStateToProps)(CategoryPage)

export default withStyles(styles, { withTheme: true })(Cats)