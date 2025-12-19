/* jshint esversion: 6 */
/*
 * @Description:
 * @Author: 李大玄
 * @Date: 2021-04-29 10:08:39
 * @FilePath: /scrm-web-view/src/utils/uuid.js
 */

import {
  v1 as uuidv1, v4 as uuidv4, v3 as uuidv3, v5 as uuidv5,
} from 'uuid';

function create(text) {
  if (text) {
    if (Math.random() > 0.5) {
      return uuidv3(text, uuidv3.DNS);
    }
    return uuidv5(text, uuidv5.DNS);
  }
  if (Math.random() > 0.5) {
    return uuidv4();
  }
  return uuidv1();
}

const UUID = text => {
  const value = create(text);
  const id = value.replace(/-/g, '');
  return id;
};

export default UUID;
