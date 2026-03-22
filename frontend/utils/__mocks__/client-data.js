const clientData = {}

function init() {
  // should keep this updated with what the server is sending as clientData
  Object.assign(clientData, {
    requestURI: '/qpullng',
    locality: {
      culture: 'en-US',
      country: 'US',
      timezone: 'America/Los_Angeles',
      locale: 'en_US',
      language: 'en',
      directionality: 'ltr',
      determiners: {
        country: 'viaUserProfile',
        locale: 'viaLangCookie',
        timezone: 'viaUserProfile',
      },
    },
  })
}

// calling init right away so we don't have to do it in tests
init()

export { init, clientData }
