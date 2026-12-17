export function persistCollectorArchiveProgress(g) {
  // Omit result to load. Supply result.globeId and independent personal bests.
  // kindIds optionally restricts discoveries to the canonical catalog.
  const key = g.archiveKey ?? 'collector.archive.v1'
  let disk
  let storage
  try {
    storage = globalThis.localStorage
    disk = JSON.parse(storage.getItem(key))
  } catch {
    disk = null
  }
  const archive = {
    globes: Object.create(null),
    codex: [],
    badges: []
  }
  const catalog = g.kindIds ? new Set(g.kindIds.map(String)) : null
  const discover = kinds => {
    if (!Array.isArray(kinds)) return
    for (const kind of kinds) {
      if (!validId(kind)) continue
      const id = String(kind)
      if (catalog && !catalog.has(id)) continue
      if (archive.codex.length >= 32) break
      if (!archive.codex.includes(id)) archive.codex.push(id)
    }
  }
  const record = (id, value) => {
    if (!validId(id) || !value || typeof value !== 'object') return
    const name = String(id)
    const best = archive.globes[name] ??= {
      rank: null,
      score: 0,
      timeMs: null
    }
    const rank = value.rank
    if (ranks.indexOf(rank) > ranks.indexOf(best.rank)) {
      best.rank = rank
    }
    if (Number.isSafeInteger(value.score)) {
      best.score = Math.max(best.score, value.score)
    }
    const time = value.timeMs
    if (Number.isFinite(time) && time > 0) {
      best.timeMs = Math.min(best.timeMs ?? Infinity, time)
    }
    if (value.forgerUnmasked === true && !archive.badges.includes(name)) {
      archive.badges.push(name)
    }
  }
  const merge = source => {
    if (!source || typeof source !== 'object') return
    discover(source.codex)
    for (const [id, entry] of Object.entries(source.globes ?? {})) {
      record(id, entry)
    }
    if (!Array.isArray(source.badges)) return
    for (const id of source.badges) {
      if (validId(id) && archive.globes[id]) {
        record(id, { forgerUnmasked: true })
      }
    }
  }
  merge(disk)
  merge(memory.get(key))
  if (g.result) {
    discover(g.result.kinds)
    record(g.result.globeId, g.result)
  }
  const serialized = JSON.stringify(archive)
  memory.set(key, JSON.parse(serialized))
  g.archivePersistent = false
  try {
    if (storage && (g.result || memoryDirty.has(key))) {
      storage.setItem(key, serialized)
      memoryDirty.delete(key)
    }
    g.archivePersistent = !!storage
  } catch {
    g.archivePersistent = false
  }
  if (!g.archivePersistent && g.result) memoryDirty.add(key)
  g.archive = archive
  return archive
}

const memory = new Map()
const memoryDirty = new Set()
const ranks = ['B', 'A', 'S']
const validId = id =>
  (typeof id === 'string' && id.trim().length > 0 && id.length <= 128) ||
  (Number.isSafeInteger(id) && id >= 0)
