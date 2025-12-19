/*
 * @Description: application
 * @Author: 李大玄
 * @Date: 2022-07-21 14:12:53
 * @FilePath: \hw-web-client-view\src\application\index.vue
 * @LastEditors: chunxu.Zhao
 * @LastEditTime: 2023-12-01 18:06:52
 */

__webpack_public_path__ = window.static_url || window.url || "";
import Vue from "vue";
import getters from "@/store/getters";
import EWebPlat from "plat@";
import {routerBeforeEach, routes} from "@/router";
import apiMap from "@/api";
import {iconLinkArr} from "./iconLinkArr";
import utils from "plat@/src/utils";
import {responseSuccess, responseError, requestSuccess} from "./serviceExpand";
import enumList from "./enumList";
import ScrollUp from "@/utils/directive/scrollUp";
import {mixinProto} from '@/utils/mixinProto';
import "../static/css/system-dropdown.scss";
import "../static/css/common.scss";
import "@/utils/copy.js";


window["studentManagementWebView"] = apiMap;


Vue.use({
  install(Vue) {
    Vue.directive(ScrollUp.name, ScrollUp);
  }
});
Vue.prototype.$ELEMENT = {size: 'small'};

window.EWebPlat = EWebPlat;
console.log("enumList", enumList)
function createApp() {
  const files = require.context("../store/modules", false, /\.js$/);
  EWebPlat.init({
    appConfig: {
      appName: "学员管理",
      welcomeMessage: "欢迎登录学员管理后台管理系统",
      logoIconFont: "",
      enAppName: "MARKET OPERATIONS",
      pageTitle: "",
      appId: 20010,
      jumpContext: "/marketing/",
      packageName: "marketing-view"
    },
    iconLink: iconLinkArr || [],
    // directives:  // 指令 如果项目需要可以传入, 没有既不需要传
    // 菜单 如果需要菜单配置 就不会走接口请求
    navEnums: enumList,
    routes,
    routerBeforeEach,
    storeConfig: {
      modules: utils.readFile(files), getters,
      // plugins: [
      //   createPersistedState({
      //     key: "xasxaxaxsa",
      //     storage: window.localStorage //选择 sessionStorage 进行存储
      //   })
      // ],
      storage: window.sessionStorage
    },
    storeKey: "marketing-web-view",
    serviceConfig: {
      apiConfig: [],
      apiMap,
      responseSuccess,
      responseError,
      requestSuccess
    },
    layoutSetting: {
      tag: false,
      breadcrumb: true
    },
    uiDropdown: [
      {id: "logout", name: "退出", icon: "icon-logout"},
    ],
    menuConfig: { // 用来格式化获取到的菜单 后续功能在增加
      formatterMenu: (val) => {
        return enumList;
      }
    },
    obtainUserName(val) {
      return val.nickName + "(" + val.userId + ")";
    },
    obtainCompanyName(val) {
      return "公司ID: " + val.companyId;
    },
    apiMap: {
      // navEnums: '',
      userInfo: ''
    },
    init(vm) {
      const layoutSetting = vm.store.state.user.layoutSetting;
      layoutSetting.color.value = "#01847E";
      layoutSetting.layout.value = "1";
      vm.store.dispatch("setLayoutSetting", Object.assign({}, layoutSetting));
      mixinProto(Vue, vm);
    }
  });
}

createApp();
