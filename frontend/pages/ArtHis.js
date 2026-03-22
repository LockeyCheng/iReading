import React, { Component } from "react";
import { connect } from "react-redux";
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import Grid from '@material-ui/core/Grid';
import Avatar from '@material-ui/core/Avatar';
import Divider from '@material-ui/core/Divider'
import { NavLink } from 'react-router-dom'
import FormControl from '@material-ui/core/FormControl'
import Switch from '@material-ui/core/Switch'
import FormControlLabel from '@material-ui/core/FormControlLabel'
import {loadArtHisAct } from "../actions";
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

export class ArtHisPage extends Component {
  constructor(props) {
    super(props)
    this.state = {
      showAvatar: false,
    }
  }
  componentWillMount(){
    if(!this.props.getArtHisRet.data && localStorage.userId){
      this.props.loadArtHisAct(localStorage.userId)
    }
  }

  onChange = e => this.setState({ [e.target.name]: e.target.value });

  handleCheckboxChange = name => event => {
    this.setState({ [name]: event.target.checked })
  }

  render() {
    const { classes, getArtHisRet} = this.props
    const { showAvatar } = this.state
    let hisData = getArtHisRet.data ? getArtHisRet.data.details: false
    let hisArtIds = hisData? Object.keys(hisData) : []
    return (
      <div className="col-md-12 m-auto">
      <AppBar position="static" className={classes.appBar}>
            <Toolbar style={{minHeight:'56px'}}>
            <Typography variant="h6" style={{width: '100%',textAlign:'center',color:'#fff'}}>阅读历史({hisArtIds.length})
              </Typography>
            </Toolbar>
          </AppBar>
        <div className="card-body">
        <div style={{textAlign:'center',marginTop: -8}}>
        <FormControl component="fieldset">
          <FormControlLabel
            control={
              <GreenSwitch
                checked={showAvatar}
                onChange={this.handleCheckboxChange('showAvatar')}
                className={classes.switch}
              />
            }
            label={'开启文章海报缩略图'}
          />
        </FormControl>
        </div>
        {hisData && <Grid container className={classes.item1Outer}>
        {hisArtIds.map((his,idx)=>(
           <Grid item sm={4} key={idx} className={classes.hisDiv}>
           <Grid container wrap="nowrap">
           <Grid item>
            {(!showAvatar && hisData[his].title) ? <Avatar className={classes.artAvart}>{hisData[his].title.slice(0,2)}</Avatar>: <Avatar src={hisData[his].poster} className={classes.artAvart} />}
          </Grid>
             <Grid item xs>
               <Typography className={classes.artHisTitle} component={props => <NavLink to={`/article?id=${his}`} {...props} />}>{hisData[his].title}</Typography>
               <Typography>{(new Date(hisData[his].date)).toLocaleString()}    阅读时长：{(hisData[his].rtime/1000/60).toFixed(2)}分</Typography>
             </Grid>
           </Grid>
          <Divider/>
           </Grid>
        ))}
        </Grid>}
        </div>
      </div>
    );
  }
}

ArtHisPage.propTypes = {
  classes: PropTypes.object,
  history: PropTypes.object,
  loadArtHisAct: PropTypes.func.isRequired,
  getArtHisRet: PropTypes.object,
}

ArtHisPage.defaultProps = {
  data: {},
  getArtHisRet:{}
}

function mapStateToProps(state) {
  return {
    getArtHisRet: state.loadAryHis.getArtHisRet
  }
}

const ArtHisPageOut = connect(mapStateToProps,{loadArtHisAct})(ArtHisPage)

export default withStyles(styles, { withTheme: true })(ArtHisPageOut)
