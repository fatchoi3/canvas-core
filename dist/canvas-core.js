/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */


function __awaiter(thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
}

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

function _loadWasmModule (sync, filepath, src, imports) {
  function _instantiateOrCompile(source, imports, stream) {
    var instantiateFunc = WebAssembly.instantiate;
    var compileFunc = WebAssembly.compile;

    if (imports) {
      return instantiateFunc(source, imports)
    } else {
      return compileFunc(source)
    }
  }

  
var buf = null;
var isNode = typeof process !== 'undefined' && process.versions != null && process.versions.node != null;

if (isNode) {
  
buf = Buffer.from(src, 'base64');

} else {
  
var raw = globalThis.atob(src);
var rawLength = raw.length;
buf = new Uint8Array(new ArrayBuffer(rawLength));
for(var i = 0; i < rawLength; i++) {
   buf[i] = raw.charCodeAt(i);
}

}


  {
    return _instantiateOrCompile(buf, imports)
  }
}

function wasmModule(imports){return _loadWasmModule(0, null, 'AGFzbQEAAAABDgJgAX0BfWAEfX19fQF9AwMCAAEFAwEAAAcpAwtnZXRHcmlkU3RlcAAADnVwZGF0ZVBvc2l0aW9uAAEGbWVtb3J5AgAKMAIKACAAQwAAoEGVCyMAIAAgAZIiASADk0MAAAAAXSABIAOSIAJecgRAIAAPCyABCwAkEHNvdXJjZU1hcHBpbmdVUkwSLi9yZWxlYXNlLndhc20ubWFw', imports)}

function initEngine() {
    return __awaiter(this, void 0, void 0, function* () {
        // 2. WASM 인스턴스 초기화 (네트워크 fetch 없이 즉시 로드)
        const result = yield wasmModule({});
        // 환경에 따라 result 자체가 인스턴스일 수도, { instance } 형태일 수도 있음
        const instance = result.instance || result;
        const exports$1 = instance.exports;
        return {
            // 1. 격자 그리기 로직 내장
            renderGrid: (ctx, width, height) => {
                // wasmEngine 대신 exports에서 직접 함수 호출
                const step = exports$1.getGridStep(width);
                ctx.strokeStyle = '#f0f0f0';
                ctx.lineWidth = 1;
                for (let i = 0; i <= width; i += step) {
                    ctx.beginPath();
                    ctx.moveTo(i, 0);
                    ctx.lineTo(i, height);
                    ctx.stroke();
                }
                for (let i = 0; i <= height; i += step) {
                    ctx.beginPath();
                    ctx.moveTo(0, i);
                    ctx.lineTo(width, i);
                    ctx.stroke();
                }
            },
            // 2. 모든 도형을 한 번에 업데이트하고 그리기
            renderShapes: (ctx, shapes, width) => {
                return shapes.map(s => {
                    // 벽 충돌 로직
                    let newVelocity = s.velocity;
                    if (s.x + 20 >= width || s.x <= 20)
                        newVelocity *= -1;
                    // exports에서 updatePosition 호출
                    const nextX = exports$1.updatePosition(s.x, newVelocity, width, 20);
                    // 그리기
                    ctx.fillStyle = s.type === 'circle' ? '#61dafb' : '#ff7675';
                    if (s.type === 'circle') {
                        ctx.beginPath();
                        ctx.arc(nextX, s.y, 20, 0, Math.PI * 2);
                        ctx.fill();
                    }
                    else {
                        ctx.fillRect(nextX - 20, s.y - 20, 40, 40);
                    }
                    return Object.assign(Object.assign({}, s), { x: nextX, velocity: newVelocity });
                });
            }
        };
    });
}

export { initEngine };
//# sourceMappingURL=canvas-core.js.map
