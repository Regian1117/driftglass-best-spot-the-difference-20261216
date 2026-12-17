export function trackHintWarmthAndSightlines(g) {
  // Longitude, latitude and bearing are in degrees.
  const rad = Math.PI / 180
  const wrap = angle => ((angle + 180) % 360 + 360) % 360 - 180
  const clamp = value => Math.max(-1, Math.min(1, value))
  let previous = null
  let stage = 0
  const sightline = slip => {
    const yaw = wrap((slip.longitude ?? slip.bearing) - g.bearing)
    const pitch = slip.latitude ?? slip.elevation ?? 0
    const horizontal = Math.cos(pitch * rad)
    const depth = horizontal * Math.cos(yaw * rad)
    const east = horizontal * Math.sin(yaw * rad)
    const north = Math.sin(pitch * rad)
    const separation = Math.acos(clamp(depth)) / rad
    const azimuth = wrap(Math.atan2(east, north) / rad)
    return { yaw, pitch, separation, azimuth, slip }
  }
  const nearest = () => {
    let best = null
    for (const slip of g.slips ?? []) {
      if (slip.pinned) continue
      const view = sightline(slip)
      if (!Number.isFinite(view.separation)) continue
      if (!best || view.separation < best.separation) best = view
    }
    return best
  }
  const color = warmth => {
    const amber = [242, 164, 52]
    const emerald = [35, 212, 143]
    const channels = amber.map((start, i) =>
      Math.round(start + (emerald[i] - start) * warmth))
    return 'rgb(' + channels.join(',') + ')'
  }
  const read = () => {
    if (!stage) return null
    const view = nearest()
    if (!view) {
      previous = null
      return null
    }
    const { yaw, pitch, separation, azimuth } = view
    const band = Math.round((1 - separation / 180) * 6)
    const trend = previous === null ? 0 : Math.sign(band - previous)
    previous = band
    const result = {
      stage,
      hemisphere: Math.abs(yaw) > 90 ? 'back' : 'front',
      turn: Math.abs(yaw) < 10 ? 'steady' : yaw > 0 ? 'right' : 'left',
      warmth: band / 6,
      tint: color(band / 6),
      trend: ['cooler', 'steady', 'warmer'][trend + 1]
    }
    if (stage >= 2) {
      result.azimuth = (Math.round(azimuth / 45) * 45 + 360) % 360
      result.elevation = Math.abs(pitch) < 12 ? 'middle' : pitch > 0 ? 'high' : 'low'
    }
    if (stage === 3) {
      result.azimuth = azimuth
      result.elevation = pitch
      result.turnDegrees = yaw
      result.target = view.slip
    }
    return result
  }
  const advance = () => {
    if (g.daily?.noHints || !nearest()) return null
    if (stage < 3) {
      if (g.daily?.hint?.() === false) return null
      stage++
      g.onHint?.(stage)
    }
    return read()
  }
  const reset = () => {
    stage = 0
    previous = null
  }
  g.compass = { read, advance, reset,
    get stage() { return stage }
  }
  return g.compass
}
