export function resolveForgivingCarveClick(g) {
  // Points and projected radii use globe-local units centered on the dome.
  const clock = () => performance.now()
  const queue = []
  const clear = () => { queue.length = 0 }
  const candidates = input => {
    const rows = []
    for (const slip of g.slips ?? []) {
      if (slip.pinned) continue
      const p = g.project ? g.project(slip, input.side) : slip
      if (!p || p.visible === false || p.z < 0) continue
      if (Math.hypot(p.x, p.y) > 212) continue
      const distance = Math.hypot(input.x - p.x, input.y - p.y)
      if (!Number.isFinite(distance)) continue
      const radius = Math.max(1, p.radius ?? slip.radius ?? 6)
      const gap = distance - radius
      rows.push({ slip, gap, distance })
    }
    return rows.sort((a, b) => a.distance - b.distance)
  }
  const find = input => {
    const rows = candidates(input)
    const margin = 5 / input.zoom
    const direct = rows.find(row => row.gap <= 0)
    if (direct) return direct
    const close = rows.filter(row => row.gap <= margin)
    if (close.length > 1 && close[1].distance - close[0].distance < 1) return null
    return close[0]
  }
  const pin = (row, input) => {
    if (g.pinSlip) g.pinSlip(row.slip, input.side)
    else row.slip.pinned = true
    g.feedback?.('hit', row.slip)
    return { status: 'hit', slip: row.slip }
  }
  const miss = input => {
    const name = input.near?.label ?? input.near?.kind ?? 'carving'
    const message = input.near
      ? 'Just missed ' + name + ' — turn 10° or look closer!'
      : 'Try another detail.'
    g.feedback?.('miss', message)
    return { status: 'miss', message }
  }
  const flush = (time = clock()) => {
    while (queue.length) {
      const input = queue[0]
      if (input.target?.pinned) {
        queue.shift()
        continue
      }
      const row = time <= input.until && find(input)
      if (row && row.slip === input.target) {
        queue.shift()
        pin(row, input)
      } else if (time >= input.until || !g.rotating) {
        queue.shift()
        miss(input)
      } else break
    }
  }
  const click = ({ x, y, side = 'left', zoom = 1 }) => {
    if (g.loop?.paused) return { status: 'paused' }
    flush()
    if (!(Math.hypot(x, y) <= 212)) return { status: 'outside' }
    const time = clock()
    g.loop?.markInput(time)
    g.tactile?.('tap')
    const input = { x, y, side, zoom: [2.4, 3.2].includes(zoom) ? zoom : 1 }
    const row = find(input)
    if (row) return pin(row, input)
    const nearest = candidates(input)[0]
    if (nearest?.gap <= 20 / input.zoom) input.near = nearest.slip
    if (!g.rotating || !input.near) return miss(input)
    input.target = input.near
    input.until = time + 90
    queue.push(input)
    return { status: 'buffered' }
  }
  g.clicks = { click, flush, clear, candidates }
  return g.clicks
}
