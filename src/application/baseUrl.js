const baseApiUrl = {
  cnprod: {
    base: "http://plat.ying-crm.com",
  }
};

const env = "cn" + window.__sso;
export const isLocal = process.env.NODE_ENV == "development";
// 根据文件名定义接口上下文
export const contextEnum = {
  base: `${isLocal ? "" : baseApiUrl[env]?.base || ""}`,
};


export const proxyContext = {
  base: '/cnprodbase',
};

// 请求头
export const requestheader = {
  base: {
    productId: 'xxx'
  }
};
