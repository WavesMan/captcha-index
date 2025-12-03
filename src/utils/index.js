export const generateId = () => {
  return Math.random().toString(36).substr(2, 9)
}

export const formatTime = (ms) => {
  const seconds = Math.floor(ms / 1000)
  const milliseconds = ms % 1000
  return `${seconds}.${Math.floor(milliseconds / 100)}s`
}

export const isTouchDevice = () => {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0
}

export const getDeviceType = () => {
  const width = window.innerWidth
  if (width < 768) return 'mobile'
  if (width < 1024) return 'tablet'
  return 'desktop'
}

export const getChallengeDifficulty = (baseDifficulty, deviceType) => {
  const multipliers = { mobile: 0.8, tablet: 0.9, desktop: 1.0 }
  return baseDifficulty * (multipliers[deviceType] || 1.0)
}

export const getTouchTargetSize = (deviceType) => {
  return deviceType === 'mobile' ? 44 : 32
}

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

export const challengeDifficultyMap = {
  'flicker-maze': 3,
  'color-trap': 2,
  'precision-click': 4,
  'balance-drag': 3,
  'rhythm-tap': 3,
  'memory-sequence': 4,
  'math-trap': 2,
  'pattern-recognition': 5
}

const baselineTime = (d) => clamp(20000 - (d - 1) * 2000, 8000, 24000)

export const computeRedWarmIndex = (challenges) => {
  const ids = Object.keys(challenges || {})
  if (!ids.length) return { score: 0, breakdown: { attempts: 0, successes: 0, failures: 0, completed: 0, avgBestTime: null } }
  let sum = 0
  let totalWeight = 0
  let attempts = 0
  let successes = 0
  let failures = 0
  let completed = 0
  let times = []
  for (const id of ids) {
    const p = challenges[id] || {}
    const d = challengeDifficultyMap[id] || 3
    const w = d / 5
    const a = p.attempts || 0
    const s = p.successes || (p.completed ? 1 : 0)
    const f = p.failures || Math.max(0, a - s)
    const t = p.bestTime || null
    const effort = clamp(a / (2 + d), 0, 1)
    const failRatio = clamp(f / Math.max(1, a), 0, 1)
    const speed = t ? clamp(1 - t / baselineTime(d), 0, 1) : 0
    const incomplete = p.completed ? 0 : 1
    const heatEffort = effort
    const heatFailure = failRatio
    const heatSlow = 1 - speed
    const heatIncomplete = incomplete
    const chScore = (0.25 * heatEffort + 0.35 * heatFailure + 0.25 * heatSlow + 0.15 * heatIncomplete) * 100 * w
    sum += chScore
    totalWeight += w
    attempts += a
    successes += s
    failures += f
    if (p.completed) completed += 1
    if (t) times.push(t)
  }
  const score = Math.round(sum / Math.max(1, totalWeight))
  const avgBestTime = times.length ? Math.round(times.reduce((x, y) => x + y, 0) / times.length) : null
  return { score: clamp(score, 0, 100), breakdown: { attempts, successes, failures, completed, avgBestTime } }
}
