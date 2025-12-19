/*
 * @Description:
 * @Author: 李大玄
 * @Date: 2022-08-24 10:14:43
 * @FilePath: /web-framework-demo/src/application/serviceExpand.js
 * @LastEditors: 李大玄
 * @LastEditTime: 2022-08-24 10:15:21
 */

import ELEMENT from "element-ui";
import auth from "plat/src/utils/auth";
import qs from "qs";
import EWebPlat from "plat";

export function storageFun(msg) {
  ELEMENT.MessageBox.alert("登录已过期,请重新登录", "提示", {
    confirmButtonText: "确定",
    callback: () => {
      window.EWebPlat.route.push("/login");
    }
  });
}

export function responseSuccess(res) {
  let data = res.data;
  switch (data.code) {
    case 200:
      break;
    default:
      break;
  }
  return res.data;
}

export function responseError(err) {
  let data = err.response.data;

  if (err.response.status === 401) {
    storageFun(data.msg);
  }
  return err;
}

export function requestSuccess(config) {
  // let contentType = config.headers['Content-Type'];
  //
  // if (contentType !== 'multipart/form-data') {
  //   if (typeof config.data === 'string') {
  //     config.headers['Content-Type'] = 'application/json;charset=utf-8';
  //   } else {
  //     config.data = qs.stringify(config.data);
  //   }
  // }
  console.log(config)
  config.data = qs.stringify(config.data);

  if (EWebPlat.store.getters.token) {
    config.headers.productId = 20000;
    config.headers["Authorization"] = EWebPlat.store.state.user.token;
  }

  return config;
}
