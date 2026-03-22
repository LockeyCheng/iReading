import React, { Component, Fragment } from "react";
import ReactDOM from "react-dom";
import {
  HashRouter as Router,
  Route,
  Switch,
  Redirect
} from "react-router-dom";


import Header from "./components/Header";
import Alerts from "./components/Alerts";
import Home from './pages/Home'
import Discovery from './pages/Discovery'
import Cats from './pages/Category'
import Media from './pages/Media'
import Review from './pages/Review'
import Article from './pages/Article'
import Admin from './pages/Admin'
import TodayArt from './pages/TodayArt'
import ArtHisPageOut from './pages/ArtHis'
import CreationPage from './pages/Creation'
import OrgCtrlPageOut from './pages/OrgCtrl'
import FuncsCenterPage from './pages/FuncsCenter'
import { Provider } from "react-redux";
import { Provider as AlertProvider } from "react-alert";
import AlertTemplate from "react-alert-template-basic";
import store from "./store";
import cookie from 'react-cookies'

const alertOptions = {
  timeout: 5000,
  position: "bottom center"
};
var sUserAgent = navigator.userAgent.toLowerCase();
    var bIsIpad = sUserAgent.match(/ipad/i) == "ipad";
    var bIsIphoneOs = sUserAgent.match(/iphone os/i) == "iphone os";
    var bIsMidp = sUserAgent.match(/midp/i) == "midp";
    var bIsUc7 = sUserAgent.match(/rv:1.2.3.4/i) == "rv:1.2.3.4";
    var bIsUc = sUserAgent.match(/ucweb/i) == "ucweb";
    var bIsAndroid = sUserAgent.match(/android/i) == "android";
    var bIsCE = sUserAgent.match(/windows ce/i) == "windows ce";
    var bIsWM = sUserAgent.match(/windows mobile/i) == "windows mobile";
    if (!(bIsIpad || bIsIphoneOs || bIsMidp || bIsUc7 || bIsUc || bIsAndroid || bIsCE || bIsWM) ){
      if(!window.location.href.includes('127.0.0.1')){
        //window.location.href = 'https://lockeycheng.github.io';
      }
    } else {
      console.log(111)
}
const AdminRoute = ({ component: Component, ...rest }) => (
  <Route
    {...rest}
    render={props =>
      (cookie.load('credentials') && cookie.load('credentials').admin) ? (
        <Component {...props} />
      ) : (
        <Redirect
          to={{
            pathname: '/',
            state: { from: props.location },
          }}
        />
      )
    }
  />
)

class App extends Component {
  render() {
    return (
      <Provider store={store}>
      <AlertProvider template={AlertTemplate} {...alertOptions}>
          <Router>
            <Fragment>
            <Alerts />
              <div>
                <Header/>
                <Switch>
                  <Route exact path="/" component={TodayArt} />
                  <Route exact path="/home" component={Home} />
                  <Route exact path="/discovery" component={Discovery} />
                  <Route exact path="/review" component={Review} />
                  <Route exact path="/category" component={Cats} />
                  <Route exact path="/media" component={Media} />
                  <Route exact path="/article" component={Article} />
                  <Route exact path="/creation" component={CreationPage} />
                  <Route exact path="/art_his" component={ArtHisPageOut} />
                  <Route exact path="/org_ctrl" component={OrgCtrlPageOut} />
                  <AdminRoute  path="/funcs" component={FuncsCenterPage} />
                  <AdminRoute  path="/admin" component={Admin} />
                </Switch>
              </div>
            </Fragment>
          </Router>
        </AlertProvider>
      </Provider>
    );
  }
}

ReactDOM.render(<App />, document.getElementById("app"));

