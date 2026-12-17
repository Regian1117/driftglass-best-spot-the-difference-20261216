export function calibrateMissPenaltyAndGrace(g) {
  // Pass a fresh event object per click. Omit event on animation frames.
  // A new roundId resets the certificate and the single grace allowance.
  let s = g.precision
  if (!s || s.roundId !== g.roundId) {
    s = g.precision = {
      roundId: g.roundId,
      finds: 0,
      misses: 0,
      forgiven: 0,
      streak: 0,
      multiplier: 1,
      bestCombo: 1,
      score: 0,
      pulse: 0,
      x: 0,
      y: 0,
      lastEvent: null,
      pinned: new Set(),
      certificate: {
        base: 0,
        comboBonus: 0,
        precisionBonus: 0,
        penalties: 0,
        accuracy: 1,
        total: 0
      }
    }
  }
  const dt = Math.max(0, g.dt ?? 0)
  s.pulse *= Math.exp(-6.5 * dt)
  if (s.pulse < 0.001) s.pulse = 0
  s.crimsonAlpha = Math.sqrt(s.pulse)
  s.crimsonScale = 1 + s.pulse * 0.35
  const e = g.event
  if (!e || e === s.lastEvent) return s
  s.lastEvent = e
  const card = s.certificate
  const tier = Math.min(16, Math.max(1, g.tier ?? 1))
  const radius = Math.max(1, e.radius ?? 12)
  const ratio = Math.max(0, e.distance ?? Infinity) / radius
  if (e.type === 'find') {
    if (e.id != null && s.pinned.has(e.id)) return s
    if (e.id != null) s.pinned.add(e.id)
    s.finds++
    s.streak++
    s.multiplier = Math.min(12, s.streak)
    s.bestCombo = Math.max(s.multiplier, s.bestCombo)
    const base = 100
    const extra = base * (s.multiplier - 1)
    const aim = Math.round(50 * Math.max(0, 1 - ratio) ** 2)
    card.base += base
    card.comboBonus += extra
    card.precisionBonus += aim
    s.delta = base + extra + aim
    s.graceUsedThisClick = false
  } else if (e.type === 'miss') {
    s.misses++
    s.x = e.x
    s.y = e.y
    const margin = tier <= 3 ? 0.3 : 0.16
    const gentle = ratio >= 1 && ratio <= 1 + margin
    const grace = gentle && s.forgiven === 0 && s.streak > 0
    s.graceUsedThisClick = grace
    if (grace) {
      s.forgiven++
    } else {
      s.streak = 0
      s.multiplier = 1
    }
    const weight = Math.min(1, 0.2 + (tier - 1) * 0.09)
    const cost = Math.round(weight * (gentle ? 45 : 90))
    const loss = grace ? 0 : Math.min(s.score, cost)
    card.penalties += loss
    s.delta = -loss
    s.pulse = grace ? 0.36 : 1
    s.crimsonAlpha = Math.sqrt(s.pulse)
    s.crimsonScale = 1 + s.pulse * 0.35
  } else {
    return s
  }
  s.score += s.delta
  card.accuracy = s.finds / (s.finds + s.misses)
  card.total = card.base + card.comboBonus + card.precisionBonus - card.penalties
  card.bestCombo = s.bestCombo
  card.graceSaves = s.forgiven
  g.missCount = s.misses
  return s
}
