// 원의 다음 좌표를 계산하는 간단한 물리 엔진 예시
export function calculateNextPosition(currentPos: f32, velocity: f32, boundary: f32): f32 {
  let nextPos = currentPos + velocity;

  // 벽에 부딪히면 반대 방향으로 (간단한 바운스 로직)
  if (nextPos + 10 > boundary || nextPos - 10 < 0) {
    return currentPos - velocity; 
  }
  
  return nextPos;
}