import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

export default {

  plugins: {

    'postcss-import': {},

    tailwindcss: {},

    autoprefixer: {},

  },

};
