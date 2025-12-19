/*
 * @Author: web.范庆龙
 * @Date: 2020-04-26 10:40:48
 * @LastEditors: txy tianxiaoyu@jiaomuyule.com
 * @LastEditTime: 2022-12-09 15:28:25
 * @Description: file content
 */
import * as types from '../type.js';
const  group = {
    state: {
      deleteCustomer: {}, // 删除的信息
      selectUpCustomer: {}, // 置顶 置底 客服信息
      selectDownCustomer: {},
      changeCustomer: {}, // 修改权重
    },
    mutations: {
      [types.DELETECUSTOMER]: (state, deleteCustomer) => {
        state.deleteCustomer = deleteCustomer;
      },
      [types.SELECTUPCUSTOMER]: (state, selectUpCustomer) => {
        state.selectUpCustomer = selectUpCustomer;
      },
      [types.SELECTDOWNCUSTOMER]: (state, selectDownCustomer) => {
        state.selectDownCustomer = selectDownCustomer;
      },
      [types.CHANGECUSTOMER]: (state, changeCustomer) => {
        state.changeCustomer = changeCustomer;
      }
    },
    actions: {
      setDeleteCustomer({commit}, deleteCustomer = {}) {
        commit(types.DELETECUSTOMER, deleteCustomer);
      },
      setSelectUpCustomer({commit}, selectUpCustomer = {}) {
        commit(types.SELECTUPCUSTOMER, selectUpCustomer);
      },
      setSelectDownCustomer({commit}, selectDownCustomer = {}) {
        console.log(selectDownCustomer, 'selectDownCustomer');
        commit(types.SELECTDOWNCUSTOMER, selectDownCustomer);
      },
      setChangeCustomer({commit}, changeCustomer = {}) {
        commit(types.CHANGECUSTOMER, changeCustomer);
      }
    }
};

export default group;
