const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  chainWebpack: config =>{
    config.plugin("html")
    .tap(args=>{
      args[0].title = "小美掉心心";
      args[0].keywords = "在线管理系统";
      args[0].description = "在线管理系统";
      return args;
    })
  },
  devServer: {
    proxy: {
      // detail: https://cli.vuejs.org/config/#devserver-proxy
      '/api': {
        target: 'https://diaoxinxin.com',
        changeOrigin: true, // 允许跨域
        pathRewrite: {
          '^/api' : '',
        },
      },
    }
  }
})


