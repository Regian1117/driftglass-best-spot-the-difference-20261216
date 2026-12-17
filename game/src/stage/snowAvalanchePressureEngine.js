export function driveSnowAvalanchePressure(g) {
  // Call once per frame with dt in seconds and angle in degrees.
  // Keep slips stable and increment missCount for each wrong click.
  const slips = g.slips
  const n = slips.length
  const dt = Math.max(0, Math.min(g.dt ?? 0, 0.25))
  const angle = (g.angle ?? 0) * Math.PI / 180
  const tier = Math.max(1, Math.min(16, g.tier ?? 1))
  let s = g.snow
  if (!s || s.source !== slips || s.banks.length !== n) {
    s = g.snow = {
      source: slips,
      banks: new Float32Array(n),
      angle,
      elapsed: 0,
      misses: 0,
      tremor: 0,
      flash: 0,
      complete: false,
      confetti: Array.from({ length: 72 }, (_, i) => ({
        phase: i * 2.399963,
        speed: 70 + i * 31 % 118,
        x: 0,
        y: 0,
        alpha: 0,
        color: i % 2 ? '#ffd14a' : '#fff2aa'
      }))
    }
  }
  const delta = angle - s.angle
  const turn = Math.atan2(Math.sin(delta), Math.cos(delta))
  const crossing = Math.sign(Math.cos(angle)) !== Math.sign(Math.cos(s.angle))
  s.angle = angle
  const misses = g.missCount ?? 0
  const hits = Math.max(0, misses - s.misses)
  s.misses = misses
  s.tremor = Math.min(1, s.tremor * Math.exp(-9 * dt) + hits * 0.8)
  s.elapsed += dt
  s.offsetX = Math.sin(81 * s.elapsed) * s.tremor * 4
  s.offsetY = Math.cos(59 * s.elapsed) * s.tremor * 2
  const limit = 145 - tier * 4
  const age = Math.min(1, s.elapsed / limit)
  const rate = (0.22 + tier * 0.035) * (1 + age * age * 3)
  let pinned = 0
  let peak = 0
  for (let i = 0; i < n; i++) {
    const item = slips[i]
    if (item.pinned) {
      pinned++
      s.banks[i] = 0
      continue
    }
    const longitude = (item.longitude ?? i * 360 / n) * Math.PI / 180
    const facing = Math.cos(longitude + angle)
    const exposure = 0.85 + facing * 0.28
    const slope = Math.abs(Math.sin(longitude + angle))
    const shear = Math.abs(turn) * (0.24 + slope * 0.44)
    const release = crossing ? 0.22 * slope : 0
    const capacity = 24 + i * 7 % 13
    const depth = s.banks[i]
    const growth = rate * exposure * dt * (1 - depth / capacity)
    const settled = depth + growth + hits * 0.65
    s.banks[i] = Math.min(capacity, settled * Math.exp(-shear - release))
    peak = Math.max(peak, s.banks[i] / capacity)
  }
  const done = n >= 12 && n <= 20 && pinned === n
  if (done && !s.complete) s.flash = 2.6
  s.complete = done
  s.remaining = n - pinned
  s.peakDepthRatio = peak
  s.urgent = !done && peak >= 0.8
  s.fallRate = done ? 0 : rate
  s.pressure = done ? 0 : Math.min(1, peak * 0.7 + age * 0.3)
  s.flash = done ? Math.max(0, s.flash - dt) : 0
  const t = 2.6 - s.flash
  for (const piece of s.confetti) {
    const a = piece.phase
    const r = piece.speed * (1 - Math.exp(-3 * t))
    piece.x = Math.cos(a) * r
    piece.y = Math.sin(a) * r - 85 * t + 55 * t * t
    const inside = piece.x ** 2 + piece.y ** 2 < 232 ** 2
    const shimmer = 0.65 + 0.35 * Math.cos(a + 14 * t)
    piece.alpha = inside ? shimmer * Math.min(1, s.flash) : 0
  }
  return s
}
