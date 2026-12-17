export function auditAll192GlobesAnd3072Slips(g) {
  // worlds[].note, globes[].slips[{kind,anchor}], witnesses[{id,cleared,trueForger}]
  // project(anchor, degrees, globe, world) returns center-relative pixel x,y.
  // Supply expectedCount(worldIndex, globeIndex) or globe.expectedCount.
  const errors = []
  const notes = new Set()
  const kinds = new Set()
  const seen = new WeakSet()
  const inspect = (value, path) => {
    if (value === undefined) errors.push(path + ' undefined')
    if (!value || typeof value !== 'object' || seen.has(value)) return
    seen.add(value)
    if (Array.isArray(value)) {
      for (let i = 0; i < value.length; i++) inspect(value[i], path + '.' + i)
    } else {
      for (const key of Object.keys(value)) inspect(value[key], path + '.' + key)
    }
  }
  const list = value => Array.isArray(value) ? value : []
  const valid = value =>
    (typeof value === 'string' && value.trim() !== '') ||
    Number.isSafeInteger(value)
  const check = (ok, path, reason) => {
    if (!ok) errors.push(path + ' ' + reason)
  }
  const witnesses = (globe, path) => {
    const people = list(globe.witnesses)
    const ids = new Set()
    let cleared = 0
    let guilty = 0
    for (const person of people) {
      const id = person?.id
      check(valid(id) && !ids.has(String(id)), path, 'invalid or repeated witness')
      ids.add(String(id))
      const innocent = person?.cleared === true
      const forger = person?.trueForger === true
      check(innocent !== forger, path, 'ambiguous witness role')
      if (innocent) cleared++
      if (forger) guilty++
    }
    check(people.length === 5 && cleared === 4 && guilty === 1, path, 'wrong roles')
  }
  const project = (anchor, angle, globe, world, path) => {
    try {
      const point = g.project(anchor, angle, globe, world)
      const x = point?.x
      const y = point?.y
      const finite = Number.isFinite(x) && Number.isFinite(y)
      check(finite && x * x + y * y <= 235 ** 2, path, 'outside glass at ' + angle)
    } catch {
      errors.push(path + ' projection failed at ' + angle)
    }
  }
  const worlds = list(g.worlds)
  inspect(g.worlds, 'worlds')
  check(worlds.length === 16, 'vault', 'expected 16 worlds')
  let globeCount = 0
  let slipCount = 0
  for (const [wi, world] of worlds.entries()) {
    const wp = 'world ' + wi
    const note = String(world?.note).trim().normalize('NFC').toLowerCase()
    check(valid(world?.note) && !notes.has(note), wp, 'missing or duplicate note')
    notes.add(note)
    const globes = list(world?.globes)
    check(globes.length === 12, wp, 'expected 12 globes')
    globeCount += globes.length
    for (const [gi, globe] of globes.entries()) {
      const path = wp + ' globe ' + gi
      if (!globe) {
        errors.push(path + ' missing')
        continue
      }
      witnesses(globe, path)
      const slips = list(globe.slips)
      const expected = g.expectedCount?.(wi, gi) ?? globe.expectedCount
      const n = slips.length
      check(n >= 12 && n <= 20 && n === expected, path, 'wrong slip count ' + n)
      slipCount += n
      for (const [si, slip] of slips.entries()) {
        const sp = path + ' slip ' + si
        if (valid(slip?.kind)) kinds.add(String(slip.kind))
        else errors.push(sp + ' invalid kind')
        if (slip?.anchor == null) {
          errors.push(sp + ' missing anchor')
          continue
        }
        project(slip.anchor, 0, globe, world, sp)
        project(slip.anchor, 180, globe, world, sp)
      }
    }
  }
  check(globeCount === 192, 'vault', 'expected 192 globes')
  check(slipCount === 3072, 'vault', 'expected 3072 slips')
  check(kinds.size === 32, 'vault', 'expected 32 kinds')
  if (g.kindIds) {
    const catalog = new Set(g.kindIds.map(String))
    check(catalog.size === 32, 'catalog', 'expected 32 entries')
    for (const id of catalog) check(kinds.has(id), 'catalog', 'missing ' + id)
  }
  return {
    ok: errors.length === 0,
    errors,
    worlds: worlds.length,
    globes: globeCount,
    slips: slipCount,
    kinds: kinds.size
  }
}
