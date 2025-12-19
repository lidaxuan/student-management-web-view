/*
 * @Author: wangxingren
 * @Date: 2021-12-14 11:26:23
 * @LastEditors: wangxingren
 * @LastEditTime: 2021-12-15 14:40:52
 * @Descripttion: 获取后台静态文件地址变量，赋值webpackPublicPath
 * @FilePath: /edums-web-view/src/config/bundle.js
 */
__webpack_public_path__ = window.static_url ? window.static_url : ''; // eslint-disable-line
