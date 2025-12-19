// import store from '../store';
// import router from '../router';

let locked = null;

// eslint-disable-next-line consistent-return
function logout() {
  return;
  if (locked) return false;

  locked = true;
  const options = ['ConsultcluepubOptions', 'ConsultcustomerpubOptions', 'ConsultmyclueOptions', 'ConsultmycustomerOptions'];
  options.forEach(option => {
    sessionStorage.removeItem(option);
  });
  // MessageBox.alert('请重新登录', '', {
  //   confirmButtonText: '确定',
  //   callback() {
  // store.dispatch('clearToken');
  // store.dispatch('clearRoutes');
  // store.dispatch('clearAuthorityList');
  locked = false;
  //   },
  // });
}

// eslint-disable-next-line consistent-return
function noAuthOut() {
  if (locked) return false;

  locked = true;
  const options = ['ConsultcluepubOptions', 'ConsultcustomerpubOptions', 'ConsultmyclueOptions', 'ConsultmycustomerOptions'];
  options.forEach(option => {
    sessionStorage.removeItem(option);
  });
  // window.location.replace(noAuthURL);
  // store.dispatch('clearToken');
  // store.dispatch('clearRoutes');
  // store.dispatch('clearAuthorityList');
  locked = false;
}



export const request = config => {
  const {headers} = config;

  return {
    ...config,
    headers: {
      ...headers,
      Authorization: `Bearer ${window.EWebPlat.store.getters.token}`,
    },
  };
};

export const response = _response => {
  const {status, statusText = '', data = {}} = _response || {};
  let message = statusText;
  let c = '';
  if (status === 401 || status === 402 || status === 405) {
    return logout();
  }
  if (status === 403) {
    return noAuthOut();
  }
  if (status === 200) {
    const {code, msg = '', data: res} = data;

    if (code === 0) {
      return res || msg;
    }

    if (code === 401 || code === 402 || code === 405) {
      return logout();
    }

    if (code === 403) {
      return noAuthOut();
    }

    if (code === 10003) {
      // return 10003;
      return data;
    }
    // 针对客保做特殊处理
    if (code === 500 && (_response.config.url.includes('kebao') || _response.config.url.includes('checkFieldProtect') || (_response.config.url === '/wholeConfig/update' && _response.config.data.includes('defaultFiltrateCrateTime')))) {
      return data;
    } else {
      return data;
    }

    message = msg || '';
    c = code || '';
  }

  const e = new Error(message);
  e.code = c;

  throw e;
};

export const error = e => response(e.response);
