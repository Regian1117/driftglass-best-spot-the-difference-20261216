export function composeMusicBoxHarmonicScore() {
  // Start from a user gesture. A shared context can also drive the foley bank.
  let ctx
  let master
  let brass
  let timer = null
  let step = 0
  let next = 0
  let combo = 1
  const scale = [0, 2, 4, 7, 9]
  const progression = [0, 4, 2, 3]
  const beat = 60 / 84
  const pitch = degree => {
    const octave = Math.floor(degree / 5)
    const semitone = scale[degree % 5] + octave * 12
    return 130.8128 * 2 ** (semitone / 12)
  }
  const voice = (hz, at, length, peak, type) => {
    const osc = ctx.createOscillator()
    const env = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(hz, at)
    env.gain.setValueAtTime(0, at)
    env.gain.linearRampToValueAtTime(peak, at + 0.009)
    env.gain.exponentialRampToValueAtTime(0.00001, at + length)
    osc.connect(env)
    env.connect(brass)
    osc.start(at)
    osc.stop(at + length + 0.01)
    osc.onended = () => {
      osc.disconnect()
      env.disconnect()
    }
  }
  const bell = (degree, at, gain) => {
    const hz = pitch(degree)
    voice(hz, at, 2.4, gain, 'sine')
    voice(hz * 2.006, at, 0.85, gain * 0.42, 'sine')
    voice(hz * 3.97, at, 0.22, gain * 0.18, 'sine')
  }
  const schedule = () => {
    const now = ctx.currentTime
    if (next < now) next = now + 0.015
    while (next < now + 0.14) {
      const root = progression[Math.floor(step / 8) % 4]
      const index = step % 8
      if (index === 0) {
        for (const offset of [0, 2, 3]) {
          voice(pitch(root + offset), next, beat * 5, 0.065, 'triangle')
        }
        voice(pitch(root + 10), next, beat * 7, 0.045, 'sine')
      }
      const degree = root + 5 + [0, 2, 3, 5, 7, 5, 3, 2][index]
      if (index % 2 === 0 || combo >= 4) {
        bell(degree, next, 0.067 + combo * 0.003)
      }
      if (combo >= 8) bell(degree + 5, next + beat / 4, 0.035)
      step++
      next += beat / 2
    }
  }
  const start = (context = ctx ?? new AudioContext()) => {
    if (timer !== null) return ctx.resume()
    ctx = context
    master = ctx.createGain()
    master.gain.value = 0.52
    brass = ctx.createBiquadFilter()
    brass.type = 'lowpass'
    brass.frequency.value = 3250
    brass.Q.value = 1.35
    brass.connect(master)
    master.connect(ctx.destination)
    next = ctx.currentTime + 0.03
    step = 0
    schedule()
    timer = setInterval(schedule, 32)
    return ctx.resume()
  }
  const stop = () => {
    if (timer === null) return
    clearInterval(timer)
    timer = null
    const bus = master
    bus.gain.setTargetAtTime(0, ctx.currentTime, 0.04)
    setTimeout(() => bus.disconnect(), 350)
  }
  const setStreak = value => {
    combo = Math.min(12, Math.max(1, Math.floor(value)))
  }
  return { start, stop, setStreak }
}
