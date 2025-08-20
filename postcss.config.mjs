// const config = {
//   plugins: ["@tailwindcss/postcss"],
// };

// export default config;

// postcss.config.js
// postcss.config.mjs
const config = {
  plugins: {
    'postcss-flexbugs-fixes': {},
    'postcss-preset-env': {
      autoprefixer: {
        flexbox: 'no-2009',
      },
      stage: 3,
      features: {
        'custom-properties': false,
      },
    },
  },
};

export default config;