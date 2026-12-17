export function buildForgerAlibiDossiers(g) {
  const guild = [
    {
      name: 'Bram', trade: 'Gilder', stamp: 'Sun over three dots',
      tools: ['agate burnisher', 'leaf knife', 'sable mop'],
      quote: 'A breath will move a whole sheet of gold.',
      traces: {
        color: 'Warm bole under the paint betrays fresh leaf.',
        missing: 'A bare patch with polished edges once held foil.',
        extra: 'A second halo overlaps the first at a knife seam.',
        rotated: 'The sun rays turn with the burnisher strokes.',
        size: 'A broad gold border makes the carving appear larger.'
      }
    },
    {
      name: 'Sora', trade: 'Joiner', stamp: 'Split maple leaf',
      tools: ['mortise chisel', 'peg mallet', 'marking gauge'],
      quote: 'Count the pegs before you blame the timber.',
      traces: {
        color: 'Pale end grain exposes a replacement joint.',
        missing: 'An empty socket shows a peg was driven out.',
        extra: 'Twin dowels secure the added piece.',
        rotated: 'A square tenon fits a quarter turn sideways.',
        size: 'A splice extends the beam past its gauge line.'
      }
    },
    {
      name: 'Otto', trade: 'Clocksmith', stamp: 'Seven-tooth wheel',
      tools: ['pivot file', 'pin vise', 'gear cutter'],
      quote: 'Every minute leaves a witness.',
      traces: {
        color: 'Blue temper marks surround the steel pin.',
        missing: 'An idle spindle has lost its brass hand.',
        extra: 'A spare cog still carries cutting oil.',
        rotated: 'The pointer slipped exactly one tooth.',
        size: 'A larger wheel rubs the escapement housing.'
      }
    },
    {
      name: 'Ivy', trade: 'Tailor', stamp: 'Threaded crescent',
      tools: ['pinked shears', 'bone needle', 'seam ripper'],
      quote: 'Turn the hem over and read my stitches.',
      traces: {
        color: 'Dye bled along the warp into the selvage.',
        missing: 'Needle holes outline the vanished patch.',
        extra: 'A running stitch holds the new fringe.',
        rotated: 'The nap runs across the fold.',
        size: 'A second hem shortened the cloth.'
      }
    },
    {
      name: 'Milo', trade: 'Glassblower', stamp: 'Bubble inside a wave',
      tools: ['blowpipe', 'pontil', 'graphite paddle'],
      quote: 'Even clear glass remembers the fire.',
      traces: {
        color: 'Cobalt swirls beneath a smooth surface.',
        missing: 'A snapped pontil scar marks the lost drop.',
        extra: 'A trapped bubble reveals a fused bead.',
        rotated: 'The spiral bends where hot glass was twisted.',
        size: 'The swollen bulb has unusually thin walls.'
      }
    }
  ]
  const lookup = name => guild.find(member => member.name === name)
  const deduce = (name, kind, stamp) => {
    const artisan = lookup(name)
    if (!artisan) return null
    const trace = artisan.traces[kind]
    if (!trace) return 'No testimony for this carving.'
    if (!stamp) return 'Look for the ' + artisan.stamp + '. ' + trace
    if (stamp !== artisan.stamp) return name + ' is cleared by the stamp mismatch.'
    return name + ' left a matching stamp. ' + trace
  }
  const accuse = (name, culprit = g.forger, kind = g.slipKind) => {
    const artisan = lookup(name)
    if (!artisan || !lookup(culprit)) return null
    const correct = name === culprit
    const title = name + ' the ' + artisan.trade
    const message = correct
      ? title + ' unmasked! ' + (artisan.traces[kind] ?? artisan.stamp + ' confirms the verdict.')
      : title + ' cleared. The guild accepts the alibi. “' + artisan.quote + '”'
    const verdict = { correct, name, message }
    g.onVerdict?.(verdict)
    return verdict
  }
  g.dossiers = { guild, lookup, deduce, accuse }
  g.accuse ??= accuse
  return g.dossiers
}
