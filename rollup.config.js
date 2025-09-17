import babel from '@rollup/plugin-babel'
import resolve from '@rollup/plugin-node-resolve'
import commonjs from '@rollup/plugin-commonjs'
import peerDepsExternal from 'rollup-plugin-peer-deps-external'
import postcss from 'rollup-plugin-postcss'

export default {
	// Fichier d’entrée (point de départ du bundle). Rollup suit les imports depuis ce fichier.
  input: 'src/modal/view/index.js',
	// output: [ ... ] : on construit 2 bundles pour couvrir les usages modernes (ESM) et legacy (CommonJS).
  output: [
    {
      file: 'dist/modal-lib.esm.js',
      format: 'esm',
      sourcemap: true
    },
    {
      file: 'dist/modal-lib.cjs.js',
      format: 'cjs',
      sourcemap: true,
      exports: 'named'
    }
  ],
	// Dépendances externes
	external: ['react', 'react-dom'],
  plugins: [
    postcss({
			extract: 'modal-lib-p14.css', // nom fixe dans dist/
			minimize: true,
			sourceMap: true,
			extensions: ['.scss', '.css'], // les import 
			use: ['sass'], // pour la compolation sass
    }),
    babel({
      babelHelpers: 'bundled',
      exclude: 'node_modules/**', // ne transforme pas les imports de .scss et .css
			// utiliser le runtime JSX automatique, ce qui évite la dépendance à la variable globale React
      presets: [
        ['@babel/preset-react', { runtime: 'automatic' }],
        ['@babel/preset-env'] // transpile vers des cibles JS compatibles (suivant browserslist par ex.)
      ],
    }),
    resolve({ extensions: ['.js', '.jsx'] }), // Permet à Rollup de résoudre les imports sans préciser l’extension (import "./Button" trouve .js ou .jsx).
    commonjs(),
		peerDepsExternal(), // Évite d’embarquer par erreur des libs que tu veux partager avec l’app (ex: react, react-dom).
  ]
}
