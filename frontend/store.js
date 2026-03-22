import 'regenerator-runtime/runtime'
import { createStore, applyMiddleware, compose } from 'redux'
import ReduxPromise from 'redux-promise'
import createSagaMiddleware from 'redux-saga'
import { all, fork } from 'redux-saga/effects'

import { rootSagas } from './sagas'

import { rootReducer } from './reducers'

/* eslint-disable no-underscore-dangle */
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
  ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
  : compose
/* eslint-enable no-underscore-dangle */

function* rootSaga() {
  yield all([fork(rootSagas)])
}

const sagaMiddleware = createSagaMiddleware()
const middlewares = [ReduxPromise, sagaMiddleware]

const store = createStore(rootReducer, composeEnhancers(applyMiddleware(...middlewares)))

sagaMiddleware.run(rootSaga)

export default store;
