import React, { Component, Fragment } from "react";
import { withAlert } from "react-alert";
import { connect } from "react-redux";
import PropTypes from "prop-types";

export class Alerts extends Component {

  componentDidUpdate(prevProps) {
    const { alert, message } = this.props;
    if (message !== prevProps.message) {
        if(message !== ''){
            if(message.includes('ok:')){
                alert.success(message.slice(3))
            }else if(message.includes('err:')) {
                alert.error(message.slice(4));
            }else if(message.includes('warn:')){
                alert.show(message.slice(5))
            }
        }
    }
  }

  render() {
    return <Fragment />;
  }
}


Alerts.propTypes = {
    message: PropTypes.string,
}
  
Alerts.defaultProps = {
    message: ''
}
  
  
const mapStateToProps = state => ({
    message: state.msg.msg,
});

export default connect(mapStateToProps)(withAlert(Alerts));