import { wasm } from '@rollup/plugin-wasm';
import typescript from '@rollup/plugin-typescript';

export default {
  input: 'src/index.ts', // 라이브러리 진입점
  output: {
    file: 'dist/canvas-core.js',
    format: 'es', // ES Module 형식 (리액트 등에서 import 가능)
    sourcemap: true
  },
  plugins: [
    typescript(),
    wasm({
      target: 'auto-inline', // .wasm 파일을 JS 안에 문자열로 포함시켜 배포를 단순화
      maxFileSize: 100000
    })
  ]
};