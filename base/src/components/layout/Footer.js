import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import BottomNavigation from '@material-ui/core/BottomNavigation';
import BottomNavigationAction from '@material-ui/core/BottomNavigationAction';
import RestoreIcon from '@material-ui/icons/Restore';
import Fab from '@material-ui/core/Fab';
import SettingsInputAntenna from '@material-ui/icons/SettingsInputAntenna'
import Flare from '@material-ui/icons/Flare'
import Voicemail from '@material-ui/icons/Voicemail'
import PermIdentity from '@material-ui/icons/PermIdentity'
import SearchIcon from '@material-ui/icons/Search';
import Explore from '@material-ui/icons/Explore'
import Nature from '@material-ui/icons/Nature'
import PlayCircleFilled from '@material-ui/icons/PlayCircleFilled'
import { NavLink } from 'react-router-dom'
import DonutSmall from '@material-ui/icons/DonutSmall'
import GroupWork from '@material-ui/icons/GroupWork'
import WatchLater from '@material-ui/icons/WatchLater'

const HomeLink = props => <NavLink to="/" {...props} />
const DiscoveryLink = props => <NavLink to="/discovery" {...props} />
const ReviewLink = props => <NavLink to="/review" {...props} />
const MediaLink  = props => <NavLink to="/media" {...props} />
const CreationLink = props => <NavLink to="/creation" {...props} />

const styles = {
  root: {
    width: '100%',
    padding: 0,
  },
  fabButton: {
    color: '#fff',
    padding: 10,
    position: 'fixed',
    background: '#7a49dc',
    zIndex: 1,
    bottom: 43,
    left: 0,
    right: 0,
    height: 26,
    width: 26,
    minHeight: 'auto',
    margin: '0 auto',
  }
};
const urlMap={
  discovery: 1,
  review: 2,
  me: 3
}
let url = window.location.href
class FooterNavigation extends React.Component {
  state = {
    value: urlMap[url.substr(url.lastIndexOf('/')+1)] || 0,
  };

  handleChange = (event, value) => {
    this.setState({ value });
  };

  render() {
    const { classes } = this.props;
    const { value } = this.state;
    return (
      <div style={{textAlign: 'center',color:'#fff',padding:8,background:'#393146',position: 'absolute',marginBottom:0,width:'100%',borderRadius:'3px 3px 0px 0px'}}>
        <p style={{padding:6}}>Copyright <i className="fa fa-copyright"></i> all rights reserved by <a style={{color:'#00dcec'}}href="mailto:iooiooi23@163.com;lockey23i@gmail.com">Easy Reading</a>.</p>
      </div>
      );
/*
    return (
      <div>
        <BottomNavigation
          value={value}
          onChange={this.handleChange}
          showLabels
          className={classes.root}
          style={{position: 'fixed',bottom: 0,borderTop: 'solid 1px #e2d4ff'}}
        >
        
          <BottomNavigationAction label="Home" component={HomeLink} className={classes.navBottom} icon={<GroupWork />} />
          <BottomNavigationAction label="Discovery" component={DiscoveryLink} className={classes.navBottom} icon={<Explore />} />
          <BottomNavigationAction label="Media" component={MediaLink} className={classes.navBottom} icon={<PlayCircleFilled />} />
          <BottomNavigationAction label="Review" component={ReviewLink} className={classes.navBottom} icon={<WatchLater />} />
          
          
        </BottomNavigation>
        <Fab size="small" className={classes.fabButton} component={CreationLink}>
              <SettingsInputAntenna/>
        </Fab>
      </div>
    );
    */
  }
}

FooterNavigation.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(FooterNavigation);