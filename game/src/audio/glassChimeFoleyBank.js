export function craftGlassChimeFoleyBank() {
  let ctx
  let noise
  let bus
  const start = (context = ctx ?? new AudioContext()) => {
    if (ctx === context && bus) return ctx.resume()
    bus?.disconnect()
    ctx = context
    bus = ctx.createGain()
    bus.gain.value = 0.55
    bus.connect(ctx.destination)
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const data = noise.getChannelData(0)
    let low = 0
    let mid = 0
    let high = 0
    let seed = 7129
    for (let i = 0; i < data.length; i++) {
      seed = seed * 16807 % 2147483647
      const white = seed / 1073741824 - 1
      low = 0.99765 * low + white * 0.099046
      mid = 0.963 * mid + white * 0.2965164
      high = 0.57 * high + white * 1.0526913
      data[i] = (low + mid + high + white * 0.1848) * 0.16
    }
    return ctx.resume()
  }
  const play = (source, at, duration, level, attack, filter) => {
    const env = ctx.createGain()
    env.gain.setValueAtTime(0, at)
    env.gain.linearRampToValueAtTime(level, at + attack)
    env.gain.exponentialRampToValueAtTime(0.00001, at + duration)
    if (filter) source.connect(filter).connect(env)
    else source.connect(env)
    env.connect(bus)
    source.start(at)
    source.stop(at + duration)
    source.onended = () => {
      source.disconnect()
      filter?.disconnect()
      env.disconnect()
    }
  }
  const tone = (at, hz, end, duration, level, type = 'sine') => {
    const osc = ctx.createOscillator()
    osc.type = type
    osc.frequency.setValueAtTime(hz, at)
    osc.frequency.exponentialRampToValueAtTime(end, at + duration * 0.45)
    play(osc, at, duration, level, 0.002)
  }
  const burst = (at, hz, end, duration, level, attack = 0.002) => {
    const source = ctx.createBufferSource()
    source.buffer = noise
    const band = ctx.createBiquadFilter()
    band.type = 'bandpass'
    band.Q.value = 0.82
    band.frequency.setValueAtTime(hz, at)
    band.frequency.exponentialRampToValueAtTime(end, at + duration)
    play(source, at, duration, level, attack, band)
  }
  const tap = (t = ctx.currentTime) => {
    tone(t, 1470, 1468, 0.78, 0.19)
    tone(t, 3424, 3420, 0.31, 0.07)
    burst(t, 5800, 2200, 0.035, 0.14)
  }
  const ratchet = (t = ctx.currentTime) => {
    for (let i = 0; i < 3; i++) {
      const at = t + i * 0.046
      tone(at, 520 - i * 45, 210, 0.064, 0.14, 'triangle')
      burst(at, 1800, 700, 0.052, 0.32)
    }
  }
  const snap = (t = ctx.currentTime) => {
    burst(t, 4200, 800, 0.09, 0.47)
    tone(t + 0.022, 910, 760, 0.16, 0.14, 'triangle')
    tone(t + 0.023, 2110, 2100, 0.25, 0.065)
  }
  const shake = (t = ctx.currentTime) => {
    burst(t, 410, 6500, 0.61, 0.73, 0.15)
    burst(t + 0.19, 5300, 320, 0.74, 0.65, 0.11)
  }
  const stamp = (t = ctx.currentTime) => {
    tone(t, 172, 49, 0.32, 0.53)
    burst(t, 870, 120, 0.24, 0.57)
    tone(t + 0.05, 260, 120, 0.11, 0.11)
  }
  const fanfare = (t = ctx.currentTime) => {
    const chord = [261.63, 329.63, 392, 523.25]
    chord.forEach((hz, i) => {
      const at = t + i * 0.115
      tone(at, hz, hz, 1.65, 0.17, 'triangle')
      tone(at, hz * 2, hz * 2, 1.12, 0.055)
    })
  }
  return { start, tap, ratchet, snap, shake, stamp, fanfare }
}
