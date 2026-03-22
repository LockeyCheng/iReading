import cookie from 'react-cookies'
import axios from "axios";
class HttpRequestHandler {
  generateFetchOptions(method, body) {
    const options = {
      method,
      credentials: 'same-origin',
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        Accept: 'application/json',
      },
    };

    if (method === 'POST' || method === 'PUT') {

      let  credentials = cookie.load('credentials')
      if (credentials && credentials.access_token) {
        options.headers.Authorization = `Bearer ${credentials.access_token}`
      }
      if(credentials && credentials.apiKey){
        options.headers['X-AUTH-APIKEY'] =  credentials.apiKey
      }
      
      
      if (body instanceof FormData) {
        options.body = body;
        // Do not set 'Content-Type' header. Let's fetch do that.
      } else {
        options.body = JSON.stringify(body);
        options.headers['Content-Type'] = 'application/json';
      }
    }
    return options;
  }

  async getData(endpoint) {
    if(endpoint.includes('static/result')){
      const data = await axios.get(endpoint)
      .then(response => {return response.data})
      return data
    }else{
      const url = `/api/${endpoint}`
      const response = await fetch(url, this.generateFetchOptions('GET'));
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error.message);
      }

      const data = await response.json();
      return data;
    }
    
  }

  async postData(endpoint, body) {
    const url = `/api/${endpoint}`
    const response = await fetch(url,this.generateFetchOptions('POST', body),);
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error.message);
    }

    const data = await response.json();
    return data;
  }

  async putData(endpoint, body) {
    const url = `/api/${endpoint}`
    const response = await fetch(url,this.generateFetchOptions('PUT', body),);
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error.message);
    }

    const data = await response.json();
    return data;
  }
}

const HttpRequest = new HttpRequestHandler();

export { HttpRequest };
