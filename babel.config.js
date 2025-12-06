module.exports = {
  presets: [
    '@babel/preset-flow',
    '@babel/preset-typescript',
    '@babel/preset-react',
    ['@babel/preset-env', { targets: { browsers: ['defaults'] } }],
  ],
};
