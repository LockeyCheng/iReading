/**
 * Grabs the data we dump from the server into the DOM and exports them as a singleton.
 * This allows us to conveniently dump server data into the dom and use this to load
 * that data into our app.
 */
// because the way webpack is implemented, you can import this file anywhere
// in the codebase like so:
// import { clientData } from 'utils/client-data'
import debug from 'debug'
import cookie from 'react-cookies'


let profile = {}
let isAuthenticated = false
if (cookie.load('credentials')) {
  profile = cookie.load('credentials')
  isAuthenticated = true
}

const clientData = {}

const AuthService = {
  profile: profile,
  isAuthenticated: isAuthenticated,
  authenticate(profile) {
    this.isAuthenticated = true
    this.profile = profile
  },
  logout() {
    this.isAuthenticated = false
  },
}

function init() {
  const dataNode = document.getElementById('client-data')
  const clientDataString = (dataNode && dataNode.innerHTML) || '{}'

  try {
    Object.assign(clientData, JSON.parse(clientDataString))
    debug('articulator:client-data:success')('load', clientData)
  } catch (error) {
    debug('articulator:client-data:error')('load', error)
  }
}

export { init, clientData, AuthService }
