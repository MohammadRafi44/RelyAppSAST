module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    'react-native-worklets/plugin',
    'module:react-native-dotenv',
    [
      'module-resolver',
      {
        extensions: [
          '.ios.js',
          '.android.js',
          '.ios.jsx',
          '.android.jsx',
          '.js',
          '.jsx',
          '.json',
          '.ts',
          '.tsx',
        ],
        root: ['.'],
        alias: {
          '@component': './src/core/components',
          '@utils': './src/core/utils',
          '@visuals': './src/core/visuals',
          '@config': './src/core/config',
          '@assets': './src/core/assets',
          '@routes': './src/core/routes',
          '@core': './src/core',
        },
      },
    ],
  ],
};
