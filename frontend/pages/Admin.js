import React, { Component } from "react";
import { connect } from "react-redux";
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import SupervisedUserCircle from '@material-ui/icons/SupervisedUserCircle'
import Star from '@material-ui/icons/Star'
import SettingsInputAntenna from '@material-ui/icons/SettingsInputAntenna'
import BottomNavigationAction from '@material-ui/core/BottomNavigationAction';
import BottomNavigation from '@material-ui/core/BottomNavigation'
import PersonPin from '@material-ui/icons/PersonPin'
import Book from '@material-ui/icons/Book'
import GridList from '@material-ui/core/GridList';
import Divider from '@material-ui/core/Divider'
import Button from '@material-ui/core/Button'
import CheckCircle from '@material-ui/icons/CheckCircle'
import CheckCircleOutline from '@material-ui/icons/CheckCircleOutline'
import OfflineBolt from '@material-ui/icons/OfflineBolt'
import Checkbox from '@material-ui/core/Checkbox';
import { getOrgs, putOrgsAct } from  '../actions'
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
    // Promote the list into his own layer on Chrome. This cost memory but helps keeping high FPS.
    transform: 'translateZ(0)',
  },
  greenBg:{
    color:'#01ec8b'
  },
  yellowBg:{
    color:'#ff5e00'
  },
  tbHead:{
    borderBottom:'solid 1px #cecece',
    fontSize: '0.8em',
    height: 36,
  },
  tbContent:{
    borderBottom:'solid 1px #f5efef',
    height: 36,
  },
  orgOpBtn:{
    margin: 3,
    background:'#a4fff2',
    border:'solid 1px #00ffe7',
    color:'#7f618e'
  }
})

export class DiscoveryPage extends Component {
  constructor(props) {
    super(props)
    this.state = {
      value: 'users',
      checkedOrgIds: [],
    }
  }

  onChange = e => this.setState({ [e.target.name]: e.target.value });

  handleCheckbox = e =>{
    let checked = e.target.checked
    let val = e.target.value
    if(checked){
      this.setState({
        checkedOrgIds:[...this.state.checkedOrgIds, val],
      })
    }else{
      this.setState({
        checkedOrgIds: this.state.checkedOrgIds.filter(c => c !== val)
      })
    }
  }

  handleCheckboxAll = e =>{ 
    let checked = e.target.checked
    if(checked){
      let orgs = this.props.getOrgsRet.code === 0 ? this.props.getOrgsRet.data: []
      this.setState({
        checkedOrgIds: orgs.map(item=>item.id)
      })
    }else{
      this.setState({
        checkedOrgIds: []
      })
    }
  }

  handleChangeNav = (event, value) => {
    if(value === 'orgs' && !this.props.getOrgsRet.data){
      this.props.getOrgs(localStorage.userId)
    }
    this.setState({ value });
  };

  orgOperation = name => event =>{
    let data={
      opType: name,
      userid: localStorage.userId,
      orgIds: this.state.checkedOrgIds,
    }
    this.props.putOrgsAct(data)
    this.setState({
      checkedOrgIds: []
    })
    setTimeout(()=>{
      this.props.getOrgs(localStorage.userId)
    },3000)
  }

  render() {
    const { classes, getOrgsRet } = this.props
    let orgs = getOrgsRet.code === 0 ? getOrgsRet.data: []
    const { value, checkedOrgIds } = this.state
    return (
      <div className="col-md-12 m-auto">
        <AppBar position="static" className={classes.appBar}>
          <Toolbar style={{minHeight:'56px'}}>
          <Typography variant="h6" style={{width: '100%',textAlign:'center',color:'#fff'}}>管控中心</Typography>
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
                <BottomNavigationAction label="用户"  component="span" value="users" className={classes.navBottom} icon={<PersonPin />} />
                <BottomNavigationAction label='组织' component="span" value='orgs' className={classes.navBottom} icon={<SupervisedUserCircle />} />
                <BottomNavigationAction label="文章" component="span" value="arts" className={classes.navBottom} icon={<Book />} />
              </BottomNavigation>
          </GridList>
        </div>
        <Divider style={{margin: 6, background:'#e8e8e8'}}/>
        {value === 'orgs' && <div>
        <Typography style={{textAlign:'center'}}>
        <Button variant="outlined" size='small' component='span' className={classes.orgOpBtn} onClick={this.orgOperation('approve')}>核准</Button>
        <Button variant="outlined" size='small' component='span' className={classes.orgOpBtn} onClick={this.orgOperation('decline')}>拒绝</Button>
        <Button variant="outlined" size='small' component='span' className={classes.orgOpBtn} onClick={this.orgOperation('revoke')}>撤销</Button>
        </Typography>
        <table style={{width: '100%'}}>
          <tr className={classes.tbHead}>
            <th>
              <Checkbox
                checked={checkedOrgIds.length === orgs.length}
                onChange={this.handleCheckboxAll}
                inputProps={{
                  'aria-label': 'primary checkbox',
                }}
              />
            </th>
            <th>组织名称</th>
            <th>创建人</th>
            <th>创建时间</th>
            <th>状态</th>
          </tr>
        {orgs.map(org=>(
          <tr key={org.id} className={classes.tbContent}>
          <td>
            <Checkbox
              checked={checkedOrgIds.includes(org.id)}
              onChange={this.handleCheckbox}
              value={org.id}
              color="primary"
              inputProps={{
                'aria-label': 'secondary checkbox',
              }}
            />
          </td>
          <td>{org.orgName}</td>
          <td>{org.creator.split('_')[0]}</td>
          <td>{(new Date(org.createTime)).toDateString()}</td>
          <td>{org.status === 'approve' ? <CheckCircle className={classes.greenBg}/> : <CheckCircleOutline className={classes.yellowBg}/>}</td>
        </tr>
        ))}
        </table>
        </div>}
        </div>
      </div>
    );
  }
}

DiscoveryPage.propTypes = {
  classes: PropTypes.object,
  history: PropTypes.object,
  getOrgs: PropTypes.func.isRequired,
  putOrgsAct: PropTypes.func.isRequired,
  getOrgsRet: PropTypes.object,
  putOrgsRet: PropTypes.object,
}

DiscoveryPage.defaultProps = {
  getOrgsRet: {},
  putOrgsRet:{},
}

function mapStateToProps(state) {
  return {
    getOrgsRet: state.getOrgs.getOrgsRet,
    putOrgsRet: state.putOrgs.putOrgsRet,
  }
}

const Admin = connect(mapStateToProps,{getOrgs, putOrgsAct})(DiscoveryPage)

export default withStyles(styles, { withTheme: true })(Admin)
