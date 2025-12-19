/*
 * @Description:
 * @Author: web.wangxingren
 * @Date: 2022-08-23 16:18:28
 * @LastEditors: web.wangxingren
 * @LastEditTime: 2022-08-23 16:27:33
 * @FilePath: /el-crm-web-view/src/utils/validRules.js
 */
// 对象不为空
export function isNotEmptyObj(objectNotEmpty) {
  return Object.keys(objectNotEmpty).length;
}
// 对象不为空
export function isPhone(val) {
  const pattern = /^[1][3-9][\d]{9}/;
  return pattern.test(val);
}
// 中文姓名验证
export function isCnName(name) {
  const pattern = /^[\u4E00-\u9FA5]{2,4}$/;
  return pattern.test(name);
}
// 长度
export function isWordlen(val, length) {
  const arr = length.split('-');
  // const pattern = /^\w{15}$|^\w{18}$/
  const pattern = new RegExp(`^\\w{${arr[0]}}$|^\\w{${arr[1]}}$`);
  return pattern.test(val);
}
export function isNumber(val) {
  return /\D/g.test(val);
}
// 空格校验
export function isTrim(val) {
  return /^\S*$/g.test(val);
}
export function validRule(type, msg = '不能为空', event = 'change') {
  const validFuc = {
    // 手机号校验
    validPhone: (rule, val, cb) => {
      if (!isPhone(val)) {
        cb(new Error('请输入正确手机号'));
      } else {
        cb();
      }
    },
    // 不能为0
    zero_func: (rule, val, cb) => {
      if (Number(val) === 0) {
        cb(new Error(msg));
      } else {
        cb();
      }
    },
    // 对象不为空
    obj_func: (rule, val, cb) => {
      if (!isNotEmptyObj(val)) {
        cb(new Error(msg));
      } else {
        cb();
      }
    },
    // 正整数
    // eslint-disable-next-line consistent-return
    validPosInt: (rule, val, cb) => {
      if (Number.isNaN(Number(val)) || /\./g.test(val)) {
        return cb(new Error('请输入正整数'));
      }
      const temp = Number(val);
      if (temp >= 0 && Number.isInteger(temp)) {
        cb();
      } else {
        cb(new Error('请输入正整数'));
      }
    },
    // 负整数
    // eslint-disable-next-line consistent-return
    validMinusPosInt: (rule, val, cb) => {
      if (Number.isNaN(Number(val)) || /\./g.test(val)) {
        return cb(new Error('请输入正整数'));
      }
      const temp = Number(val);
      if (temp <= 0 && Number.isInteger(temp)) {
        cb();
      } else {
        cb(new Error('请输入负整数'));
      }
    },
    // 非零正整数
    nonZeroIntegerFunc: (rule, val, cb) => {
      if (val === '' || (val && Number(val) > 0 && Number.isInteger(Number(val)) && !/\./g.test(val))) {
        cb();
      } else {
        cb(new Error('请输入大于0的正整数'));
      }
    },
    // 非空非零判断
    noneZeroRequired: (rule, val, cb) => {
      if (Number(val) === 0) {
        cb(new Error('该项不能为0或空'));
      } else {
        cb();
      }
    },
    // 非中文输入判断
    validNoChinese: (rule, val, cb) => {
      if (val && val.search(/[\u4e00-\u9fa5]/) > -1) {
        cb(new Error('此项不支持中文输入'));
      } else {
        cb();
      }
    },
    // 校验非法字符串
    validLegalName: (rule, val, cb) => {
      if (typeof val === 'string') {
        const reg = /^[A-Za-z0-9\u4e00-\u9fa5&\-（）·]+$/gm;
        if (val && !String(val).match(reg)) {
          return cb(new Error('不能输入非法字符'));
        }
        return cb();
      }
      return cb(new Error('请确保数据格式为字符串'));
    },
    // 字符数量控制
    validUplimit: (rule, val, limit, cb) => {
      if (val === '') {
        cb();
      }
      if (val.length > Number(limit)) {
        cb(new Error(`字符请控制在${limit}字以内`));
      } else {
        cb();
      }
    },
    // 空格校验
    validTrim: (rule, val, cb) => {
      if (!isTrim(val)) {
        cb(new Error('不能包含空格'));
      } else {
        cb();
      }
    },
    // 字符长度10
    valid_len_50: (rule, val, cb) => {
      validFuc.validUplimit(rule, val, 50, cb);
    },
  };
  switch (type) {
    case 'required':
      return [{ required: true, message: msg, trigger: event }];
    case 'phone':
      return [
        { required: true, message: msg, trigger: event },
        { validator: validFuc.validPhone, trigger: event },
      ];
    // 非空非零
    case 'noneZeroRequired':
      return [
        { required: true, message: msg, trigger: event },
        { validator: validFuc.noneZeroRequired, trigger: event },
      ];
    case 'array':
      return [{
        type: 'array', required: true, message: msg, trigger: event,
      }];
    case 'objectNotEmpty':
      return [
        { required: true, message: msg, trigger: event },
        { validator: validFuc.obj_func, message: msg, trigger: event },
      ];
    // 校验非法字符串
    case 'validLegalName':
      return [
        { required: true, message: msg, trigger: event },
        { validator: validFuc.validLegalName, trigger: event },
      ];
    // 必填、正整数、非0
    case 'validPosIntNoneZero':
      return [
        { required: true, message: msg, trigger: event },
        { validator: validFuc.validPosInt, trigger: event },
        { validator: validFuc.noneZeroRequired, trigger: event },
      ];
      // 字符长度，必填
    case 'validLength50':
      return [
        { required: true, message: msg, trigger: event },
        { validator: validFuc.valid_len_50, trigger: event },
      ];
    default:
      return [
        { required: true, message: msg, trigger: event },
      ];
  }
}
