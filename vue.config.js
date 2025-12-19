const os = require("os");
const WebpackBar = require("webpackbar");
const ProgressBarWebpackPlugin = require("progress-bar-webpack-plugin");
const path = require("path");
const webpack = require("webpack");
const HtmlWebpackPlugin = require("html-webpack-plugin");

const cdn = {
  css: [
    "//statics.easyliao.com/web/public/plugin/nprogress/0.2.0/nprogress.min.css"
  ],
  js: [
    "http://statics.easyliao.com/web/project/env_loginUrl.js",
    "//statics.easyliao.com/web/vue/vue/2.6.14/vue.min.js",
    "//statics.easyliao.com/web/public/plugin/nprogress/0.2.0/nprogress.min.js",
    "//statics.easyliao.com/web/vue/vuex/3.6.2/vuex.min.js",
    "//statics.easyliao.com/web/vue/axios/0.21.1/axios.min.js",
    "//statics.easyliao.com/web/public/plugin/lodash/4.17.21/lodash.min.js",
    "//statics.easyliao.com/web/vue/vue-router/3.5.2/vue-router.min.js",
    "//statics.easyliao.com/web/el-web-basic/vuedraggable/Sortable.min.js",
    "//statics.easyliao.com/web/el-web-basic/vuedraggable/dist/vuedraggable.umd.js",
    "//statics.easyliao.com/web/el-web-basic/wangeditor/wangEditor.min.js"
  ]
};
const argv = require("plat/src/utils/getargv");
console.log(123, process.env.NODE_ENV);
const target = "http://plat.ying-crm.com";
const version = {
  test: 'v1.2.3',
  pre: 'v1.0.0',
  prod: 'v1.0.0'
};
module.exports = {
  productionSourceMap: false,
  lintOnSave: false, //去掉eslint检验
  publicPath: "",
  outputDir: `dist`, // /${version[argv.mode] || "v1.0.0"}
  assetsDir: "",
  // 多线程打包
  parallel: os.cpus().length / 2,
  css: {
    extract: true,
    // requireModuleExtension: true,
    sourceMap: false,
    loaderOptions: {
      sass: {
        prependData: '@import "@/static/css/_variables.scss";'
      },
      scss: {
        prependData: '@import "@/static/css/_variables.scss";'
      }
    }
  },
  chainWebpack: (config) => {
    config.module.rule('pug').use('pug-plain-loader').loader('pug-plain-loader').end();
    config.plugin("provide").use(webpack.ProvidePlugin, [{
      "window.Quill": "quill"
    }]);
    // 清除css，js版本号
    config.output.filename("js/[name].js").end();
    config.output.chunkFilename("js/[name].js").end();
    config.plugin("extract-css").tap(() => [
      {filename: "css/[name].css", chunkFilename: "[name].css", ignoreOrder: true}
    ]);
    config.module.rule('images').use('url-loader').loader('url-loader').tap(options => {
      return options;
    });

    // 生产环境或本地需要cdn时，才注入cdn  lib
    if (argv.islib) {
      config.plugin("html").use(HtmlWebpackPlugin).tap((args) => {
        args.cdn = cdn;
        return args;
      });
    } else {
      config.plugin("html").tap((args) => {
        args[0].cdn = cdn;
        return args;
      });
    }
    config.resolve.alias
      .set("plat@", path.join(__dirname, "node_modules/plat"))
      .set("ui@", path.join(__dirname, "node_modules/el-ui"))
      .set("@", path.join(__dirname, "src"))
      .set("@assets", path.join(__dirname, "src/assets"))
      .set("@static", path.join(__dirname, "src/static"))
      .set("@scss", path.join(__dirname, "src/assets/style"));

    config.optimization.chunkIds = "deterministic";
    config.plugins.delete("prefetch");
    config.plugins.delete("preload");
  },
  configureWebpack: (config) => {
    config.output.library = "private-messenger-web-view"; //
    config.output.libraryTarget = "umd"; // umd
    config.output.umdNamedDefine = true;
    config.output.libraryExport = "private-messenger-web-view";
    config.output.jsonpFunction = "webpackJsonp_private-messenger-web-view";
    config.entry.app = path.join(__dirname, "src", "application", "index.js");
    config.plugins.push(new WebpackBar(), new ProgressBarWebpackPlugin());

    config.externals = {
      vue: "Vue",
      vuex: "Vuex",
      axios: "axios",
      lodash: "_",
      "vuedraggable": "vuedraggable",
      "sortable": "Sortable",
      "window.wangEditor": "wangEditor",
      "vue-router": "VueRouter",
      echarts: "echarts"
      // 'element-ui': 'ELEMENT',
      // "nprogress": "nprogress",
    };
    config.performance = {
      hints: false
    };
    // 去掉注释
    config.plugins.push();
  },
  devServer: {
    port: 4141,
    open: true,
    headers: {
      "Access-Control-Allow-Origin": "*"
    },
    proxy: {
      "/cnprodbase": {
        target,
        changeOrigin: true,
        pathRewrite: {
          "^/cnprodbase": ""
        }
      },
    }
  }
};
