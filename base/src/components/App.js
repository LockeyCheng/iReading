import React, { Component, Fragment } from "react";
import ReactDOM from "react-dom";
import {
  HashRouter as Router,
  Route,
  Switch,
  Redirect
} from "react-router-dom";

import { Provider as AlertProvider } from "react-alert";
import AlertTemplate from "react-alert-template-basic";
import FooterNavigation from "./layout/Footer";
import Header from "./layout/Header";
import Login from "./accounts/Login";
import Home from './base/Home'
import Discovery from './base/Discovery'
import Cats from './base/Category'
import Media from './base/Media'
import Review from './base/Review'
import Article from './base/Article'
import PrivateRoute from "./common/PrivateRoute";
import CreationPage from './creation/Creation'
import { Provider } from "react-redux";
import store from "../store";
import { loadUser } from "../actions/auth";

// Alert Options
const alertOptions = {
  timeout: 3000,
  position: "top center"
};

class App extends Component {
  render() {
    return (
      <Provider store={store}>
        <AlertProvider template={AlertTemplate} {...alertOptions}>
          <Router>
            <Fragment>
              <div>
                <Header/>
                <Switch>
                  <Route exact path="/" component={Home} />
                  <Route exact path="/discovery" component={Discovery} />
                  <Route exact path="/review" component={Review} />
                  <Route exact path="/category" component={Cats} />
                  <Route exact path="/media" component={Media} />
                  <Route exact path="/article" component={Article} />
                  <Route exact path="/creation" component={CreationPage} />
                  <Route exact path="/login" component={Login} />
                  <Route exact path="/register" component={Login} />
                  <PrivateRoute exact path="/creation" component={CreationPage} />
                </Switch>
              </div>
              <FooterNavigation/>
            </Fragment>
          </Router>
        </AlertProvider>
      </Provider>
    );
  }
}

ReactDOM.render(<App />, document.getElementById("app"));

