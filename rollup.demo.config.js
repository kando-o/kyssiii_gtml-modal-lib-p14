import babel from '@rollup/plugin-babel'
import resolve from '@rollup/plugin-node-resolve'
import commonjs from '@rollup/plugin-commonjs'
import serve from 'rollup-plugin-serve'
import livereload from 'rollup-plugin-livereload';
import postcss from 'rollup-plugin-postcss'
import replace from '@rollup/plugin-replace'

export default {
  input: 'demo/main.jsx',
  output: {
    file: 'demo/dist/bundle.js',
    format: 'esm',
    sourcemap: true,
  },
  plugins: [
    resolve({ extensions: ['.js', '.jsx'] }),
    commonjs(),
    babel({
      babelHelpers: 'bundled',
      exclude: 'node_modules/**',
			//utiliser le runtime JSX automatique, ce qui évite la dépendance à la variable globale React
      presets: [
        ['@babel/preset-react', { runtime: 'automatic', development: true }],
        ['@babel/preset-env', { targets: { esmodules: true } }]
      ]
    }),
    livereload({ watch: 'demo/dist' }),  // Activation du rechargement en direct sur le dossier 'dist'
    serve({
      open: true, // ouvrir automatiquement dans le navigateur
      contentBase: ['demo'], // dossier à servir
      port: 3005
    }),
    postcss({
      extract: 'demo/dist/modal-lib-demo.css', // nom fixe dans demo/dist
      minimize: true,
      sourceMap: true,
      extensions: ['.scss', '.css'],
      use: ['sass'],
    }),
    replace({
      preventAssignment: true,
      'process.env.NODE_ENV': JSON.stringify('development'),
    }),
  ]
}
