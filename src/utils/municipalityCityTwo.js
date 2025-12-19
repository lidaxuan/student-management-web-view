import municipalityCityThree from './municipalityCityThree';

import { deepCopy } from './utils';

const arr = deepCopy(municipalityCityThree);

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
