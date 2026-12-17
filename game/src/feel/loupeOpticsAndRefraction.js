export function calibrateBrassLoupeOptics(g) {
  const presets = Object.freeze([2.4, 3.2])
  const tau = Math.PI * 2
  const radius = 48
  const outer = radius + 7
  let zoom = presets[0]
  const inspect = enabled => {
    zoom = presets[Number(Boolean(enabled))]
    return zoom
  }
  const bounds = (x, y) => {
    const angle = Math.atan2(y, x)
    const r = Math.hypot(x, y)
    const focus = Math.min(r, 212 - radius / zoom)
    const center = Math.min(r, 212 - outer)
    const dx = Math.cos(angle)
    const dy = Math.sin(angle)
    return {
      x: center * dx,
      y: center * dy,
      fx: focus * dx,
      fy: focus * dy,
      angle, zoom
    }
  }
  const unproject = (lens, x, y) => ({
    x: lens.fx + (x - lens.x) / lens.zoom,
    y: lens.fy + (y - lens.y) / lens.zoom,
    zoom: lens.zoom
  })
  // Render from a separate square globe texture, spanning -212 through 212.
  const paint = (ctx, texture, x, y) => {
    const lens = bounds(x, y)
    const scale = texture.width / 424
    const half = radius / zoom
    ctx.save()
    ctx.translate(lens.x, lens.y)
    const arc = (r, start, end, color, width) => {
      ctx.beginPath()
      ctx.arc(0, 0, r, start, end)
      ctx.strokeStyle = color
      ctx.lineWidth = width
      ctx.stroke()
    }
    ctx.save()
    ctx.beginPath()
    ctx.arc(0, 0, radius, 0, tau)
    ctx.clip()
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(texture,
      (212 + lens.fx - half) * scale,
      (212 + lens.fy - half) * scale,
      half * 2 * scale, half * 2 * scale,
      -radius, -radius, radius * 2, radius * 2)
    const light = -2.2 + Math.sin(lens.angle) * 0.24
    arc(46, light - 1, light + 1, '#acffffaa', 2)
    arc(45, light + 2, light + 4, '#ff906888', 2)
    ctx.restore()
    const bevel = ctx.createConicGradient(light, 0, 0)
    const tones = ['#fffbd0', '#aa6620', '#523211', '#ffdf82',
      '#fff2ac', '#906026', '#47250c', '#cf923e', '#fffbd0']
    tones.forEach((tone, i) => bevel.addColorStop(i / 8, tone))
    arc(51, 0, tau, bevel, 6)
    arc(54, 0, tau, '#42240d', 1)
    arc(50, light - 0.16, light + 0.16, '#fff', 1)
    if (zoom === 3.2) arc(47, 0, tau, '#ffdf82', 2)
    for (let i = 0; i < 4; i++) {
      ctx.rotate(tau / 4)
      ctx.fillStyle = '#102427'
      ctx.fillRect(4, -1.5, 10, 3)
      ctx.fillStyle = '#fff'
      ctx.fillRect(4, -0.5, 10, 1)
    }
    arc(3, 0, tau, '#fff', 1)
    ctx.restore()
    return lens
  }
  g.loupe = { bounds, paint, inspect, presets, unproject,
    get zoom() { return zoom }
  }
  return g.loupe
}
