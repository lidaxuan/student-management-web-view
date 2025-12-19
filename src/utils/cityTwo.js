import cityThree from './cityThree';

import { deepCopy } from './utils';

const arr = deepCopy(cityThree);

export default arr.map(({ children = [], ...item } = {}) => {
  if (children) {
    children = children.map((subItem = {}) => {
      delete subItem.children;

      return subItem;
    });
  }

  return {
    ...item,
    children,
  };
});
