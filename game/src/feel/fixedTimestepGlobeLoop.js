export function runFixedTimestepGlobeLoop(g) {
  g.loop?.dispose?.()
  const dt = 1 / 120
  const now = () => performance.now()
  const intervals = new Float64Array(120)
  let index = 0
  let count = 0
  let last = null
  let pending = null
  let debt = 0
  let request = null
  let paused = true
  let disposed = false
  let period = 0
  let deadline = 0
  const stats = {
    ticks: 0,
    frames: 0,
    droppedSeconds: 0,
    inputToPaintMs: null,
    fpsP10: null
  }
  const reset = () => {
    last = pending = null
    deadline = debt = count = index = 0
    stats.fpsP10 = null
  }
  const sample = ms => {
    if (ms <= 0) return
    intervals[index] = 1000 / ms
    index = (index + 1) % intervals.length
    count = Math.min(intervals.length, count + 1)
    if (count === 10 || stats.frames % 30 === 0) {
      stats.fpsP10 = intervals.slice(0, count).sort()[Math.floor((count - 1) / 10)]
    }
  }
  const schedule = () => {
    if (!paused && request === null) request = requestAnimationFrame(frame)
  }
  const frame = time => {
    request = null
    if (paused) return
    if (time + 0.25 < deadline) return schedule()
    deadline = period ? Math.max(time, deadline + period) : time
    if (deadline <= time) deadline = time + period
    const elapsed = last === null ? 0 : Math.max(0, time - last)
    last = time
    sample(elapsed)
    debt += elapsed / 1000
    const due = Math.floor((debt + 1e-10) / dt)
    debt = Math.max(0, debt - due * dt)
    stats.droppedSeconds += Math.max(0, due - 4) * dt
    for (let i = 0; i < Math.min(4, due); i++) {
      stats.ticks++
      g.keyboard?.update(dt)
      g.step?.(dt, stats.ticks)
      g.clicks?.flush?.()
      if (paused) return
    }
    g.paint?.(debt / dt, time)
    stats.frames++
    if (pending !== null) {
      stats.inputToPaintMs = Math.max(0, now() - pending)
      pending = null
    }
    schedule()
  }
  const pause = () => {
    paused = true
    g.keyboard?.reset()
    g.clicks?.clear()
    if (request !== null) cancelAnimationFrame(request)
    request = null
    reset()
  }
  const resume = () => {
    if (disposed || !paused) return
    reset()
    paused = false
    schedule()
  }
  const setFps = fps => {
    period = fps > 0 ? 1000 / Math.max(30, fps) : 0
    deadline = 0
  }
  const markInput = (time = now()) => {
    if (!paused && pending === null) pending = time
  }
  const dispose = () => {
    pause()
    disposed = true
  }
  g.loop = { pause, resume, dispose, setFps, markInput, stats, dt,
    get paused() { return paused }
  }
  resume()
  return g.loop
}
