/*
 * @Author: web.张超
 * @Date: 2020-04-14 12:00:48
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2022-07-20 10:12:31
 * @Description: 新增文件大小转换
 */
/* eslint-disable */

export const formatDate = (d = '', format = 'yyyy-MM-dd hh:mm') => {
  let date = new Date();
  try {
    if (d === null) {
      return '';
    }
    date = new Date(d);
  } catch (e) {
    return '';
  }
  if (date.toString() === 'Invalid Date') {
    return '';
  }

  const o = {
    'M+': date.getMonth() + 1, // month
    'd+': date.getDate(), // day
    'h+': date.getHours(), // hour
    'm+': date.getMinutes(), // minute
    's+': date.getSeconds(), // second
    'q+': Math.floor((date.getMonth() + 3) / 3), // quarter
  };

  if (/(y+)/.test(format)) {
    format = format.replace(RegExp.$1, (`${date.getFullYear()}`).substr(4 - RegExp.$1.length));
  }

  Object.keys(o).forEach((k) => {
    if (new RegExp(`(${k})`).test(format)) {
      format = format.replace(RegExp.$1, RegExp.$1.length === 1 ? o[k] : (`00${o[k]}`).substr((`${o[k]}`).length));
    }
  });

  return format;
};

export const deepCopy = (obj, cache = []) => {
  if (obj === null || typeof obj !== 'object') return obj;

  const hit = cache.filter(_ => _.original === obj)[0];

  if (hit) return hit.copy;

  const copy = Array.isArray(obj) ? [] : {};

  cache = [...cache, { original: obj, copy }];

  Object.keys(obj).forEach((key) => {
    copy[key] = deepCopy(obj[key], cache);
  });

  return copy;
};

export const authorityList = (list = []) => {
  if (Array.isArray(list)) {
    return list.map(({ code = '' }) => code);
  }

  return [];
};

export const conver = (bytes => {
  bytes *= 100;
  if (bytes === 0) return '0 B';

  const k = 1024;

  const sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  // eslint-disable-next-line no-restricted-properties
  const num = bytes / Math.pow(k, i);
  const sum = Math.floor(num) / 100;
  // eslint-disable-next-line no-restricted-properties
  return `${sum} ${sizes[i]}`;
});

// 递归数组
export const deepArray = ((data,children = 'children') => {
  const result = [];
  function test_parse(source) {
    for (const key in source) {
      if (source[key].id) {
        result.push(source[key]);
      }
      if (source[key][children]) {
        test_parse(source[key][children]);
      }
    }
  }
  test_parse(data);
  return result;
});

// 节流器
export const fnThrottle = (this_,method, delay, duration)  => {
  var that = this_;
  var timer = this_.timer;
  var begin = new Date().getTime();
  return function() {
    var current = new Date().getTime();
    clearTimeout(timer);
    if (current - begin >= duration) {
      method();
      begin = current;
    } else {
      that.timer = setTimeout(function() {
        method();
      }, delay);
    }
  };
}
// 随机生成

export const  random = (min, max) =>{
  return Math.floor(Math.random() * (max - min)) + min;
}


//自定义添加class方法
export const  addClass = (ele, name) =>{
  if (name) {
      //判断该dom有没有class，有则在原class基础上增加，无则直接赋值
      ele.className ? ele.className = ele.className + " " + name : ele.className = name;
  } else {
      throw new Error("请传递一个有效的class类名");
  };
};

//自定义删除class类方法
export const  removeClass = (ele, name) => {
  //将className属性转为数组
  let classArr = ele.className.split(" "),
      index = classArr.indexOf(name);
  //将符合条件的class类删除
  index > -1 ? classArr.splice(index, 1) : null;
  ele.className = classArr.join(" ");
};

// 将条件组value值转换为label值 暂时废弃
export const transformLabelByValue = (list,data)=>{
  return data
}



// 延迟请求 一次最多请求两条
export const delayRequet = (req,s = 2)=>{
  if(req.length <= s){
    req.map(item=>item())
  }else {
    const current = req.splice(0,s)
    Promise.all(current.map(g=>g())).then(res=>{
      delayRequet(req,s)
    })
  }
}


// 截取get请求数据
export const GetQueryString = (query,name)=> {
  var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)");
  var r = query.substr(1).match(reg);
  if (r != null)
      return unescape(r[2]);
  return "";
}

// get请求赋值
export const replaceParamVal = (url, paramName, replaceWith) => {
  // var oUrl = this.location.href.toString();
  const oUrl = url;
  // eslint-disable-next-line no-eval
  const re = eval(`/(${paramName}=)([^&]*)/gi`);
  const nUrl = oUrl.replace(re, `${paramName}=${replaceWith}`);
  return nUrl;
}

export function querySearchAsync(arr, queryString, key) {
  let restaurants = [].concat(_.cloneDeep(arr));
  let results = queryString ? restaurants.filter(createStateFilter(queryString, key)) : restaurants;
  return [].concat(results);
}

export function timeJudgment(timer) {
  let nowe = new Date(); // 当前的系统时间
  let oldtime = new Date(timer); //目标时间
  let t_year = oldtime.getFullYear();
  let t_month = oldtime.getMonth() + 1;
  let t_day = oldtime.getDate();
  let t_hour = oldtime.getHours();
  let t_minute = oldtime.getMinutes();
  if (t_month < 10) {
    t_month = "0" + t_month;
  }
  if (t_day < 10) {
    t_day = "0" + t_day;
  }
  if (t_hour < 10) {
    t_hour = "0" + t_hour;
  }
  if (t_minute < 10) {
    t_minute = "0" + t_minute;
  }

  let n_year = nowe.getFullYear();
  let n_month = nowe.getMonth() + 1;
  let n_day = nowe.getDate();
  // let mistiming = nowe - oldtime;  // 计算出当前时间，与目标时间的时间差

  if (t_year == n_year && t_month == n_month && t_day == n_day) {
    // 当天
    return `${t_hour}:${t_minute}`;
  }
  // console.log(n_day , t_day, n_day - t_day);
  if (t_year == n_year && t_month <= n_month) {
    return `${t_month}/${t_day}`;
  }
  if (t_year == n_year && t_month == n_month && n_day < t_day) {
    return `${t_month}/${t_day}`;
  }
  return `${t_year}/${t_month}/${t_day}`;
}

export function timeDefault(days = 7) {
  let date = new Date();
  // 通过时间戳计算
  let defalutStartTime = date.getTime() - days * 24 * 3600 * 1000; // 转化为时间戳
  let defalutEndTime = date.getTime();
  let startDateNs = new Date(defalutStartTime);
  let endDateNs = new Date(defalutEndTime);
  // 月，日 不够10补0
  defalutStartTime =
    startDateNs.getFullYear() +
    "-" +
    (startDateNs.getMonth() + 1 >= 10 ? startDateNs.getMonth() + 1 : "0" + (startDateNs.getMonth() + 1)) +
    "-" +
    (startDateNs.getDate() >= 10 ? startDateNs.getDate() : "0" + startDateNs.getDate());
  defalutEndTime =
    endDateNs.getFullYear() +
    "-" +
    (endDateNs.getMonth() + 1 >= 10 ? endDateNs.getMonth() + 1 : "0" + (endDateNs.getMonth() + 1)) +
    "-" +
    (endDateNs.getDate() >= 10 ? endDateNs.getDate() : "0" + endDateNs.getDate());
  return [defalutStartTime, defalutEndTime];
}

export function toKb(limit) {
  if (!limit) {
    return "0KB";
  }
  var size = "";
  if (limit < 0.1 * 1024) {
    //如果小于0.1KB转化成B
    size = limit.toFixed(0) + "B";
  } else if (limit < 0.1 * 1024 * 1024) {
    //如果小于0.1MB转化成KB
    size = (limit / 1024).toFixed(0) + "KB";
  } else if (limit < 0.1 * 1024 * 1024 * 1024) {
    //如果小于0.1GB转化成MB
    size = (limit / (1024 * 1024)).toFixed(2) + "MB";
  } else {
    //其他转化成GB
    size = (limit / (1024 * 1024 * 1024)).toFixed(2) + "GB";
  }
  var sizestr = size + "";
  var len = sizestr.indexOf(".");
  var dec = sizestr.substr(len + 1, 2);
  if (dec == "00") {
    //当小数点后为00时 去掉小数部分
    return sizestr.substring(0, len) + sizestr.substr(len + 3, 2);
  }
  return sizestr;
}

