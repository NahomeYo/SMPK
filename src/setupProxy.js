const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function setupProxy(app) {
  app.use(
    '/api/chmeetings',
    createProxyMiddleware({
      target: 'https://api.chmeetings.com',
      changeOrigin: true,
      pathRewrite: {
        '^/api/chmeetings': '',
      },
      onProxyReq(proxyReq) {
        proxyReq.setHeader('Origin', 'https://smpk.chmeetings.com');
        proxyReq.setHeader('Referer', 'https://smpk.chmeetings.com/');
        proxyReq.setHeader('x-ch-clientid', 'smpk');
        proxyReq.setHeader('x-ch-lang', 'en');
        proxyReq.setHeader('x-ch-referer', 'https://www.smpkchurch.com/');
        proxyReq.setHeader(
          'x-frontend-url',
          encodeURIComponent('https://smpk.chmeetings.com/Calendar/4895C97227BEBCDF?isEmbed=true')
        );
      },
    })
  );
};
