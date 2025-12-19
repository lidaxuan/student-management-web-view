/*
 * @Description:
 * @Author: chunxu.Zhao
 * @Date: 2023-11-19 10:37:17
 * @LastEditors: chunxu.Zhao
 * @LastEditTime: 2023-11-22 14:55:44
 * @FilePath: \el-crm-web-view\src\utils\protectCompanyConfig.js
 */
const env = window.oss;
const devCompanyList = ['40295']; // '40295'
const prdCompanyList = ['51818'];
const companyList = env === 'dev' ? devCompanyList : prdCompanyList;
export default companyList;
