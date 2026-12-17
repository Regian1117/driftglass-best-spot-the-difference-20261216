export function simulateShakeStormParticles(g) {
  // Warm up once before rendering. Positions are relative to sphere center.
  // Supply shakeDown from the S key or increment shakeCount on a button tap.
  const s = g.storm ??= createStorm(g.seed)
  const profile = profiles[g.biome] ?? profiles.snow
  const dt = Math.max(0, Math.min(0.1, g.dt ?? 0))
  const count = g.shakeCount ?? 0
  if ((g.shakeDown && !s.down) || count > s.count) {
    s.gust = 1
    s.spin *= -1
  }
  s.count = count
  s.down = !!g.shakeDown
  s.gust *= Math.exp(-2.45 * dt)
  s.time += dt
  s.shape = profile[0]
  s.tint = profile[1]
  s.active = profile[2]
  const flow = profile[3]
  const wind = profile[4]
  const drag = Math.exp(-3 * dt)
  for (let i = 0; i < s.active; i++) {
    const z = s.depth[i]
    const phase = i * 2.34 + s.time * (1 + z)
    const radius = 235 - s.size[i]
    const x = s.x[i]
    const y = s.y[i]
    const spin = s.spin * s.gust * (2 + z)
    const drift = wind * Math.sin(phase)
    const lift = flow * (0.45 + z) + wind * 0.35 * Math.cos(phase)
    s.vx[i] = drag * s.vx[i] + (1 - drag) * drift
    s.vy[i] = drag * s.vy[i] + (1 - drag) * lift
    const a = spin * dt
    const c = Math.cos(a)
    const b = Math.sin(a)
    let u = x * c - y * b + dt * s.vx[i]
    let v = y * c + x * b + dt * s.vy[i]
    if (u * u + v * v >= radius * radius) {
      // Re-enter at the upstream edge, including for rising embers.
      u = (s.random() - 0.5) * radius * 1.9
      v = Math.sqrt(radius * radius - u * u) * 0.98
      if (flow > 0) v *= -1
      s.vx[i] = -u * 0.1
      s.vy[i] = flow
    }
    s.x[i] = u
    s.y[i] = v
    s.rotation[i] += dt * (spin + Math.sin(phase) * wind / 9)
    const edge = radius * radius - u * u - v * v
    const fade = Math.min(1, Math.max(0, edge / 6000))
    s.alpha[i] = fade * (0.25 + z * 0.55 + 0.15 * Math.sin(phase))
  }
  return s
}

const profiles = Object.assign(Object.create(null), {
  snow: ['flake', '#effaff', 196, 38, 13],
  spring: ['petal', '#ffbdd7', 110, 27, 32],
  autumn: ['leaf', '#e79942', 84, 44, 39],
  ember: ['spark', '#ffb364', 144, -62, 20],
  aurora: ['dust', '#82ffe7', 220, -9, 24]
})

const createStorm = (seed = 7123) => {
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const buffer = () => new Float32Array(220)
  const s = {
    time: 0, gust: 0, spin: 1, count: 0, down: false, random,
    x: buffer(), y: buffer(), vx: buffer(), vy: buffer(),
    depth: buffer(), rotation: buffer(), alpha: buffer(), size: buffer()
  }
  for (let i = 0; i < 220; i++) {
    const r = Math.sqrt(random()) * 230
    const a = random() * Math.PI * 2
    s.depth[i] = random()
    s.size[i] = 1 + 3 * s.depth[i]
    s.rotation[i] = a
    s.x[i] = r * Math.cos(a)
    s.y[i] = r * Math.sin(a)
  }
  return s
}
