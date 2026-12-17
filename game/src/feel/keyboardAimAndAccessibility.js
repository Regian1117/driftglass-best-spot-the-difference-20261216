export function bindKeyboardAimAndAccessibility(g) {
  g.keyboard?.dispose?.()
  const root = g.inputRoot ?? window
  const held = new Set()
  const aim = { x: 0, y: 0, side: 'left', contrast: false }
  const suspects = ['Bram', 'Sora', 'Otto', 'Ivy', 'Milo']
  const moves = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1]
  }
  let speed = 0
  const reset = () => {
    held.clear()
    speed = 0
    g.clicks?.clear()
  }
  const update = dt => {
    let x = 0
    let y = 0
    for (const code of held) {
      x += moves[code][0]
      y += moves[code][1]
    }
    const length = Math.hypot(x, y)
    if (!length) {
      speed = 0
      return
    }
    speed = Math.min(180, speed + 800 * dt)
    const step = speed * dt / length
    aim.x += x * step
    aim.y += y * step
    const scale = Math.max(1, Math.hypot(aim.x, aim.y) / 212)
    aim.x /= scale
    aim.y /= scale
    g.onAim?.(aim)
  }
  const down = event => {
    if (event.ctrlKey || event.altKey || event.metaKey) return
    if (event.target?.closest?.('input,textarea,select,button,[contenteditable]')) return
    const code = event.code
    const suspect = /^Digit[1-5]$/.test(code) && suspects[Number(code[5]) - 1]
    if (g.mode!=="hunt" || (!moves[code] && !suspect && code!=="Tab")) return
    if (g.loop?.paused || event.defaultPrevented) return
    event.preventDefault()
    if (event.repeat) return
    g.loop?.markInput()
    if (moves[code]) held.add(code)
    else if (suspect) g.accuse?.(suspect)
    else if (code === 'Tab') {
      aim.side = aim.side === 'left' ? 'right' : 'left'
      g.onAim?.(aim)
    } else if (code === 'KeyC') {
      aim.contrast = !aim.contrast
      g.onAim?.(aim)
    } else g.clicks?.click(aim)
  }
  const up = event => held.delete(event.code)
  const paint = ctx => {
    ctx.save()
    ctx.beginPath()
    ctx.arc(aim.x, aim.y, 9, 0, Math.PI * 2)
    ctx.strokeStyle = '#000'
    ctx.lineWidth = aim.contrast ? 6 : 3
    ctx.stroke()
    ctx.strokeStyle = aim.contrast ? '#fff' : '#ffd675'
    ctx.lineWidth = aim.contrast ? 3 : 1
    ctx.stroke()
    ctx.restore()
  }
  root.addEventListener('keydown', down)
  window.addEventListener('keyup', up)
  window.addEventListener('blur', reset)
  const dispose = () => {
    reset()
    root.removeEventListener('keydown', down)
    window.removeEventListener('keyup', up)
    window.removeEventListener('blur', reset)
  }
  g.keyboard = { aim, update, paint, reset, dispose }
  return g.keyboard
}
