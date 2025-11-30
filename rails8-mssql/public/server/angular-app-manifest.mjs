
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/static"
  },
  {
    "renderMode": 2,
    "route": "/about"
  },
  {
    "renderMode": 2,
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "route": "/profile"
  },
  {
    "renderMode": 2,
    "route": "/productlist"
  },
  {
    "renderMode": 2,
    "route": "/productcatalog"
  },
  {
    "renderMode": 2,
    "route": "/productsearch"
  },
  {
    "renderMode": 2,
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 9776, hash: '971187a933dcf223c9616c6b4aee9c3ca6b0dd5921d57412d70605b11cae7897', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1023, hash: '7198a568ad19ae302077aa2fed60c60c9947495cbfd10d92a8822adbfa440e14', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 53804, hash: 'b10835c44021e90278f35ba9936357c0c1c38a3195fc863fb0c6c9043ad31cbb', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'static/index.html': {size: 41556, hash: 'e204680450c84692f3cd418473b0a25b3befe8a8ebfcf61b68acc74abc092faa', text: () => import('./assets-chunks/static_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 46856, hash: '5057a56ed44bf8fb69eed6d68c877534e62182d9bb55a25f29171a2a943f1a80', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'productsearch/index.html': {size: 46958, hash: '523b137a217f1769ca709ee4b09b98011239780fe311f5ca4f62cd3013e0c711', text: () => import('./assets-chunks/productsearch_index_html.mjs').then(m => m.default)},
    'productcatalog/index.html': {size: 56650, hash: '72b1ec2518809046f81985467612090a188780ebbde3be34c50d3b6002777b65', text: () => import('./assets-chunks/productcatalog_index_html.mjs').then(m => m.default)},
    'productlist/index.html': {size: 56756, hash: '89bd73b6907e9ca253d1518fb296cc63c8c1438d1ec8ba06aba63d6cef6f44af', text: () => import('./assets-chunks/productlist_index_html.mjs').then(m => m.default)},
    'about/index.html': {size: 47387, hash: '503dbe7e01ff9ce5693ab00bb3c06be6edc32d1c37a35fbe941112095fe2c2cd', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'profile/index.html': {size: 61254, hash: 'a694a582c63642090a1bd424f093323e5e4bdc8e19983722d7147db2274189e2', text: () => import('./assets-chunks/profile_index_html.mjs').then(m => m.default)},
    'styles.css': {size: 396704, hash: 'd+zBPSfIKoU', text: () => import('./assets-chunks/styles_css.mjs').then(m => m.default)}
  },
};
