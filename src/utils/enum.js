/* jshint esversion: 6 */
/*
 * @Description:
 * @Author: 李大玄
 * @Date: 2021-06-02 15:48:55
 * @FilePath: /scrm-web-view/src/utils/enum.js
 */

export const messageType = {
  1: '已发送',
  2: '已撤回',
};

export const msgSendStateEnum = {
  1: '待发送',
  2: '已发送',
  3: '已取消',
};

export const msgSendDetailStateEnum = {
  0: '未发送',
  1: '已确认',
  2: '已发送',
};

export const keywordStatus = {
  1: '启用',
  0: '禁用',
};

export const sessionType = {
  1: '客户',
  2: '群聊',
  3: '内部成员',
  4: '单聊',
  5: '群聊',
  6: '群聊会话',
};

export const messageTypeEnum = {
  a: '全部',
  b: '图片',
  c: '视频',
  d: '文件',
  e: '语音',
  f: '连接',
  g: '语音通话',
  h: '文字',
  bc: '图片/视频',
};

export const messageTypeList = [
  { name: '全部', key: '1', comp: 'SessionPresentation' },
  { name: '图片/视频', key: '2', comp: 'Mediacomp' },
  { name: '文件', key: '3', comp: 'File' },
  { name: '链接', key: '4', comp: 'Link' },
  { name: '语音通话', key: '5', comp: 'Voice' },
  // { name: '语音', key: '6', comp: 'Voice' },
];

export const actionRecordEnum = {
  1: '发送名片',
  2: '接收名片',
  3: '删除客户',
  4: '发送位置',
  5: '接收位置',
  6: '发送红包',
  7: '接收红包',
};

export const stageType = {
  1: '添加新客户',
  2: '跟进中',
  3: '付款客户',
  4: '未成交',
  5: '已输单',
};

export const fileTypeEnum = {
  ImageUpload: 'image/png, image/jpeg, image/gif',
  VideoUpload: 'video/mp4, video/avi',
  FileUpload: '.pdf,.doc,.docx,.xlsx,.pptx,.csv,.xls,.ppt',

  posterMtetial: 'image/png, image/jpeg, image/gif',
  videoMtetial: 'video/mp4, video/avi',
  //               4    4     5    6     6    7     7
  fileMtetial: '.doc,.docx,.pdf,.ppt,.pptx,.xlsx,.xls',
  articleMtetial: '',
};

export const fileTypeNumEnum = {
  doc: 4,
  docx: 4,
  pdf: 5,
  ppt: 6,
  pptx: 6,
  xlsx: 7,
  xls: 7,
};

export const sexTypeEnum = {
  1: 'iconqiwei_nan',
  2: 'iconqiwei_nv',
};

export const joinSceneEnum = {
  1: '由成员邀请入群（直接邀请入群）',
  2: '由成员邀请入群（通过邀请链接入群）',
  3: '通过扫描群二维码入群',
};

export const fillTypeEnum = {
  1: '文本框',
  2: '单选',
  3: '复选',
  4: '时间',
  5: '时间区间',
  6: '地区',
  7: '下拉单选',
  8: '下拉多选',
};

export const sexEnum = {
  1: 'man',
  2: 'woman',
  3: 'all',
  4: 'unknow',
};

// 红包
export const redpacketEnum = {
  1: '普通红包',
  2: '拼手气群红包',
  3: '激励群红包',
};

// 视频号
export const sphfeedEnum = {
  2: '图片',
  4: '视频',
  9: '直播',
};

// 消息转发
export const chatRecordEnum = {
  ChatRecordText: '[文本]',
  ChatRecordFile: '[文件]',
  ChatRecordImage: '[图片]',
  ChatRecordVideo: '[视频]',
  ChatRecordLink: '[链接]',
  ChatRecordLocation: '[位置]',
  ChatRecordMixed: '[未知]',
};

// 好友欢迎语的类型
export const showType = {
  2: '图片',
  3: '视频',
  4: '网页',
  6: '文章',
  png: '图片',
  jpg: '图片',
  jpeg: '图片',
  gif: '图片',
  mp4: '视频',
  avi: '图片',
  pdf: 'pdf',
  doc: '文档',
  docx: '文档',
  xlsx: '表格',
  pptx: 'ppt',
  ppt: 'ppt',
  xls: '表格',
  // 2:"图片",
  // 2:"图片",
};

export const marketStatus = {
  0: { name: '全部', key: 0 },
  1: { name: '未开始', key: 1 },
  2: { name: '进行中', key: 2 },
  3: { name: '已结束', key: 3 },
};
