// .wasm을 직접 부르는 대신, AS가 만들어준 js 바인딩을 부릅니다.
// 파일명이 release.js 라면 아래와 같이 가져옵니다.
import * as engine from "../build/release.js"; 

export async function initEngine() {
  // bindings: esm 옵션 덕분에 별도의 instantiate 과정 없이 
  // 내부의 함수들을 바로 사용할 수 있는 상태로 가져옵니다.
  return {
    getNextPos: engine.calculateNextPosition,
    // 추가한 다른 함수들도 engine.함수명 으로 접근 가능합니다.
  };
}