// 1. .js 대신 .wasm 바이너리를 직접 가져옵니다 (인라인 빌드용)
// @ts-ignore
import wasmModule from "../build/release.wasm"; 

export async function initEngine() {
  // 2. WASM 인스턴스 초기화 (네트워크 fetch 없이 즉시 로드)
  const result = await wasmModule({});
  // 환경에 따라 result 자체가 인스턴스일 수도, { instance } 형태일 수도 있음
  const instance = result.instance || result;
  const exports = instance.exports as any;

  return {
    // 1. 격자 그리기 로직 내장
    renderGrid: (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      // wasmEngine 대신 exports에서 직접 함수 호출
      const step = exports.getGridStep(width);
      ctx.strokeStyle = '#f0f0f0';
      ctx.lineWidth = 1;
      for (let i = 0; i <= width; i += step) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, height); ctx.stroke();
      }
      for (let i = 0; i <= height; i += step) {
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(width, i); ctx.stroke();
      }
    },

    // 2. 모든 도형을 한 번에 업데이트하고 그리기
    renderShapes: (ctx: CanvasRenderingContext2D, shapes: any[], width: number) => {
      return shapes.map(s => {
        // 벽 충돌 로직
        let newVelocity = s.velocity;
        if (s.x + 20 >= width || s.x <= 20) newVelocity *= -1;
        
        // exports에서 updatePosition 호출
        const nextX = exports.updatePosition(s.x, newVelocity, width, 20);

        // 그리기
        ctx.fillStyle = s.type === 'circle' ? '#61dafb' : '#ff7675';
        if (s.type === 'circle') {
          ctx.beginPath();
          ctx.arc(nextX, s.y, 20, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(nextX - 20, s.y - 20, 40, 40);
        }

        return { ...s, x: nextX, velocity: newVelocity };
      });
    }
  };
}