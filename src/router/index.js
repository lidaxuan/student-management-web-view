/*
 * @Description: router
 * @Author: 李大玄
 * @Date: 2022-07-18 22:07:33
 * @FilePath: \private-messenger-web-view\src\router\index.vue
 * @LastEditors: xuhaofeng
 * @LastEditTime: 2025-03-07 10:30:57
 */
import EWebPlat from "plat";
import NProgress from "nprogress";
import auth from "plat/src/utils/auth";

export const children = [

  {path: '/index', meta: {title: "我的线索"}, component: () => import( /*webpackChunkName: "myCustomerView"*/ "@/views/saiyoudemo/index.vue")},

];
export const routes = [
  {
    path: "/",
    name: "index",
    component: () => import( /*webpackChunkName: "entry"*/ "../views/layout.vue"),
    children: children
  },
  {
    path: "/login",
    name: "login",
    component: () => import( /*webpackChunkName: "entry"*/ "../views/login.vue"),
    children: children
  }
];

function jumpRoute(routeName, next, to) {
  if (routeName !== "/") {
    if (auth.checkPermission(routeName)) {
      auth.jumpConfig(to);
      next();
    } else {
      // 使用绝对路径避免相对路径导致的路由解析问题
      next({path: '/404'});
    }
  }
  // 情况3)
  else {
    // 明确使用对象形式跳转，减少不确定性
    next({path: auth.getFirstPermission()});
  }
}

export const routerBeforeEach = (to, from, next) => {
  const store = EWebPlat.store;
  NProgress.start();
  console.log("to", to)
  console.log(123123123, store.state.user.token);
  try {
    // ✅ 1. 登录页白名单，必须最先放行（防止死循环）


    // ✅ 2. URL 携带 access_token（单点 / 外部系统进入）
    if (to.query.access_token) {
      console.log(222222)
      store.dispatch('setToken', 'token');
      auth.entrySystem(to.path, next, to.query);
      return;
    }
    // ✅ 1. 登录页白名单，必须最先放行（防止死循环）
    if (to.path === '/login') {
      next();
      return;
    }

    console.log("store.state.user.token", store.state.user.token)
    // ✅ 3. 已有 token
    if (store.state.user.token) {
      // 登录信息校验
      console.log("auth.checkLoginInfo()", auth.checkLoginInfo())
      if (auth.checkLoginInfo()) {
        // 有 token 且校验通过，按权限跳转或放行
        jumpRoute(to.path, next, to);
      } else {
        // token 失效，回登录页
        next({ path: '/login' });
      }
      return;
    }

    console.log(54444444)
    // ✅ 4. 未登录，跳转登录页
    next({path: '/login'});
  } catch (error) {
    console.error(error);
    // 防止异常导致路由卡死
    next();
  }
};

