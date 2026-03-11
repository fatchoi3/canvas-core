// 격자 간격을 계산하는 함수 (예: 화면 크기에 맞춰 동적으로 간격 조정 가능)
export function getGridStep(width: f32): f32 {
  return width / 20.0; // 화면을 항상 20칸으로 나눔
}

// 도형의 다음 위치를 계산하는 핵심 로직
export function updatePosition(currentPos: f32, velocity: f32, boundary: f32, size: f32): f32 {
  let nextPos = currentPos + velocity;

  if (nextPos + size > boundary || nextPos - size < 0) {
    return currentPos; // 실제로는 여기서 속도를 반전시켜야 하지만, 일단 위치만 반환
  }
  return nextPos;
}