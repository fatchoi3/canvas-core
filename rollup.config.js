import { wasm } from '@rollup/plugin-wasm';
import typescript from '@rollup/plugin-typescript';
import dts from 'rollup-plugin-dts';

export default [
    {
        input: 'src/index.ts',
        output: {
            file: 'dist/canvas-core.js',
            format: 'es',
            sourcemap: true
        },
        plugins: [
            typescript({
                // [해결 1] AssemblyScript 파일은 TypeScript 검사에서 제외합니다.
                exclude: ["assembly/**/*.ts"],
                // [해결 2] Promise 등을 인식할 수 있도록 컴파일러 옵션을 설정합니다.
                compilerOptions: {
                    lib: ["ES2015", "DOM"],
                    target: "ES2015"
                }
            }),
            wasm({
                target: 'auto-inline', // 파일을 별도로 두지 않고 JS 안에 집어넣음
                maxFileSize: 1000000,   // 충분히 큰 값으로 설정 (약 1MB)
                sync: []                // 필요한 경우 동기 로딩 설정
            })
        ]
    },
    {
        input: "src/index.ts",
        output: [{ file: "dist/canvas-core.d.ts", format: "es" }],
        plugins: [
            dts({
                // dts 빌드 시에도 assembly 파일은 무시합니다.
                exclude: ["assembly/**/*.ts"]
            })
        ],
    },
];