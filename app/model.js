export const catState = {
  mood: 50,
  energy: 7,
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function getCatState() {
  return { ...catState };
}

export function applyStudy() {
  catState.energy = clamp(catState.energy - 2, 0, 10);
  catState.mood = clamp(catState.mood - 10, 0, 100);
}

export function applyRest() {
  catState.energy = clamp(catState.energy + 3, 0, 10);
  catState.mood = clamp(catState.mood + 5, 0, 100);
}

export function applyFun() {
  catState.energy = clamp(catState.energy - 1, 0, 10);
  catState.mood = clamp(catState.mood + 15, 0, 100);
}
