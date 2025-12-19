// import request from '@/utils/request.js'
// import { ElMessage, ElMessageBox } from "element-plus"
import qs from 'qs';

export default {
    download(downloadurl, queryParams, fileName) {
      let allurl = downloadurl;
      if(downloadurl.indexOf('?') === -1){
        allurl += '?';
      }else{
        allurl += '&';
      }
      if(queryParams){
        allurl += qs.stringify(queryParams);
      }
      request.get(allurl, {responseType: 'blob'}).then(data => {
        const url = window.URL.createObjectURL(new Blob([data]));
        const link = document.createElement('a');
        link.href = url;
        link.target="_blank";
        link.setAttribute('download', fileName);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
      this.info('下载中, 请稍候');
    },
    info(message) {
      this.message('info', message);
    },
    error(message){
      this.message('error', message);
    },
    message(type, message){
      ElMessage({
        type: type,
        message: message
      });
    },
    confirm(message, callback){
      ElMessageBox.confirm(
          message,
          'Warning',
          {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
          }
      ).then(callback);
    },
    getDefaultQueryTime(day){
      const formatterDate = function(date){
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      };
      const date = new Date();
      if(day){
        date.setDate(date.getDate() + day);
      }
      const str = formatterDate(date);
      // return ["2025-09-01", "2025-09-29"];
      return [str, str];
    }
};
