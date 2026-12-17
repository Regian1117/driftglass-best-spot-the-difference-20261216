export function curateDailyGlobeChallenge(g) {
  const size = 192
  const hash = text => {
    let value = 2166136261
    for (const char of String(text)) {
      value = Math.imul(value ^ char.charCodeAt(0), 16777619)
    }
    return value >>> 0
  }
  const calendar = date => {
    const day = new Date(date).toISOString().slice(0, 10)
    return { day, ordinal: Date.parse(day) / 86400000 }
  }
  const dayInfo = calendar(g.dailyDate ?? Date.now())
  const seed = String(g.dailySeed ?? 'guild')
  const master = Boolean(g.masterNoHint)
  const { day, ordinal } = dayInfo
  // A stride coprime to 192 visits every globe once per cycle.
  const index = ((ordinal * 73 + hash(seed)) % size + size) % size
  const world = Math.floor(index / 12)
  const level = index % 12
  const globe = g.vault?.[index]
  const count = globe?.slips?.length ?? 5 + Math.floor(level / 3)
  const turns = globe?.crossSideCount ?? Math.floor(level / 4)
  const parMs = (12 + count * 7 + turns * 6 + level * 2) * 1000
  const prefix = 'inspection/' + encodeURIComponent(seed) + '/'
  const key = prefix + day + (master ? '/master' : '/standard')
  const streakKey = prefix + 'pure-eye'
  const memory = g.inspectionRecords ??= new Map()
  const read = id => {
    if (memory.has(id)) return memory.get(id)
    try {
      return JSON.parse((g.storage ?? globalThis.localStorage)?.getItem(id) ?? 'null')
    } catch {
      return null
    }
  }
  const write = (id, record) => {
    memory.set(id, record)
    try {
      const store = g.storage ?? globalThis.localStorage
      store?.setItem(id, JSON.stringify(record))
    } catch {
      g.onStorageUnavailable?.(id)
    }
  }
  let best = read(key)
  let streak = read(streakKey)
  let hints = 0
  let finished = false
  const hint = () => {
    if (master || finished) return false
    hints++
    return true
  }
  const finish = (elapsedMs, usedHints = hints) => {
    if (finished || !Number.isFinite(elapsedMs) || elapsedMs <= 0) return null
    if (!Number.isInteger(usedHints) || usedHints < 0) return null
    const pure = usedHints === 0 && hints === 0
    if (master && !pure) return null
    finished = true
    const gold = elapsedMs <= parMs && pure
    const improved = !best || elapsedMs < best.elapsedMs
    if (improved) {
      best = { day, index, elapsedMs, gold, pure }
      write(key, best)
    }
    if (pure && (!streak || ordinal > streak.ordinal)) {
      const consecutive = streak?.ordinal === ordinal - 1
      streak = { ordinal, days: consecutive ? streak.days + 1 : 1 }
      write(streakKey, streak)
    }
    const result = { gold, pure, improved, best, streak: currentStreak() }
    if (improved) g.onPersonalBest?.(best)
    g.onDailyComplete?.(result)
    return result
  }
  const currentStreak = () => {
    if (!streak || ordinal - streak.ordinal > 1 || ordinal < streak.ordinal) return 0
    return streak.days
  }
  g.compass?.reset()
  g.daily = {
    day, seed, index, world, level, globe, parMs, noHints: master,
    hint, finish, currentStreak,
    get best() { return best }
  }
  return g.daily
}
