/*
 * @Description: getters
 * @Author: 李大玄
 * @Date: 2022-06-22 18:17:24
 * @FilePath: \web-client\src\store\getters.js
 * @LastEditors: chunxu.Zhao
 * @LastEditTime: 2023-11-03 11:24:57
 */


let OptionsMap = {};
let GlobalSettingsMap = {};
let OptionsCheckPersonMap = {};

const groupGetter = {
  selectUpCustomer: state => state.group.selectUpCustomer,
  selectDownCustomer: state => state.group.selectDownCustomer,
  deleteCustomer: state => state.group.deleteCustomer,
  changeCustomer: state => state.user.changeCustomer
};

export default { ...GlobalSettingsMap, ...OptionsMap, ...OptionsCheckPersonMap, ...groupGetter };
