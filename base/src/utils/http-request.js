import axios from 'axios'
import { clientData } from './client-data'

class HttpRequestHandler {
  constructor() {
    this.instance = axios.create({
      baseURL: `${window.location.origin}/qpullng/api`,
      headers: {
        'X-CSRF-TOKEN': clientData._csrf,
      },
      withCredentials: true,
    })
  }

  generateFetchOptions(method, body, csrf) {
    const options = {
      method,
      credentials: 'same-origin',
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'X-CSRF-Token': csrf,
        Accept: 'application/json',
      },
    }
    if (method === 'POST' || method === 'PUT') {
      if (body instanceof FormData) {
        options.body = body
        // Do not set 'Content-Type' header. Let's fetch do that.
      } else {
        options.body = JSON.stringify(body)
        options.headers['Content-Type'] = 'application/json'
      }
    }
    return options
  }

  delete(url) {
    return this.instance.delete(url)
  }

  getData(url) {
    return this.instance.get(url)
  }

  postData(url, body) {
    return fetch(
      `${window.location.origin}/qpullng/api/${url}`,
      this.generateFetchOptions('POST', body, clientData._csrf),
    ).then(response => {
      if (!response.ok) {
        return Promise.reject(response)
      }

      // return a new promise to match the previous implementation (axios)
      return new Promise(function(resolve) {
        return response.json().then(data => {
          resolve({ data })
        })
      })
    })

    // return this.instance.post(url, {
    //   ...data,
    //   _csrf: clientData._csrf,
    // })
  }

  putData(url, body) {
    return fetch(
      `${window.location.origin}/qpullng/api/${url}`,
      this.generateFetchOptions('PUT', body, clientData._csrf),
    ).then(response => {
      if (!response.ok) {
        return Promise.reject(response)
      }

      // return a new promise to match the previous implementation (axios)
      return new Promise(function(resolve) {
        return response.json().then(data => {
          resolve({ data })
        })
      })
    })

    // return this.instance.post(url, {
    //   ...data,
    //   _csrf: clientData._csrf,
    // })
  }
}

const HttpRequest = new HttpRequestHandler()

export { HttpRequest }
