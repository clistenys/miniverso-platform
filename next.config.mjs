export default {
  reactStrictMode: false,
  devIndicators: false,
  async rewrites() {
    return [{source:'/reciclaverso',destination:'/portfolio/reciclaverso'},{source:'/projeto-:slug',destination:'/portfolio/:slug'}];
  },
  async redirects() {
    return [
      {source:'/index',destination:'/',permanent:true},
      {source:'/index.html',destination:'/',permanent:true},
      {source:'/kyusudoku/index.html',destination:'/kyusudoku',permanent:true},
      {source:'/projeto-:slug(treinamento-forense|e-not|alvocertomidea|reciclaverso)',destination:'/reciclaverso',permanent:true},
      {source:'/:page*.html',destination:'/:page*',permanent:true}
    ];
  }
};
