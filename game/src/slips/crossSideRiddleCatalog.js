export function attachCrossSideRiddleCatalog(g) {
  const pairs = [
    ['stack', 'flue'], ['lamp', 'lantern pendant'],
    ['baker', 'parcel'], ['dial', 'sign'],
    ['vane', 'spire'], ['awning', 'canopy'],
    ['fox', 'urn'], ['post', 'gate'],
    ['banner', 'bell'], ['wheel', 'mill'],
    ['well', 'bucket'], ['kite', 'reel'],
    ['bridge', 'chain'], ['rooster', 'shutter'],
    ['fountain', 'basin'], ['boat', 'mooring'],
    ['clock', 'hammer'], ['rose', 'trellis'],
    ['drum', 'flag'], ['key', 'lock']
  ]
  // Each row follows four consecutive pairs, wrapping after pair twenty.
  const rows = [
    [
      'A brick fell down the stack. Which far vent caught it?',
      'The lamp burns high. Its dangling twin surrendered a drop of oil.',
      'Flour on the baker’s thumb left a white seal on the delivery.',
      'The dial skipped noon. Which shop still says closed?'
    ], [
      'The vane took a gust hard enough to bend its distant footing.',
      'A shortened awning donated a stripe to the market roof.',
      'The fox has a wet tail. Which clay vessel lost its lid?',
      'A leaning post pulls the far hinges out of square.'
    ], [
      'The banner tore free and wound its fringe around the clapper.',
      'A tooth missing from the wheel stopped one sail across the hill.',
      'A deeper well demands another knot above the water pail.',
      'The kite climbs higher. Count the turns of thread left behind.'
    ], [
      'The bridge rose one plank. A link slipped on the opposite bank.',
      'The rooster sang early. One sleepy window has already opened.',
      'A forked fountain jet carved a second groove in its bowl.',
      'The boat drifted east and pulled a dock ring sideways.'
    ], [
      'The clock struck twice. Look for the extra dent on its striker.',
      'A heavy rose snapped a slat behind the garden.',
      'A split drum missed the signal to lower the colors.',
      'The key lost a tooth inside the far door.'
    ], [
      'Snow plugs the stack. Soot has escaped through a side vent.',
      'The lamp hangs lower because its counterweight rose.',
      'The baker ran out of ribbon. Find the loaf tied with straw.',
      'A reversed dial sent the painter’s arrow the wrong way.'
    ], [
      'Lightning blackened the vane and ran down the tower tip.',
      'A sagging awning drained rain onto the opposite tent.',
      'The fox stole a blue bead from the funeral vase.',
      'The post shed a nail. Which latch now hangs loose?'
    ], [
      'The banner gained a tassel cut from the ringing rope.',
      'A wheel spun backward and unwound the grain hoist.',
      'Ice sealed the well. Its pail came home empty.',
      'A snag ripped the kite and tugged the spool off its peg.'
    ], [
      'A cart broke the bridge rail. Its repair cost a length of chain.',
      'A silent rooster left one green window fast asleep.',
      'Copper in the fountain stained the receiving stone green.',
      'The boat took on cargo. Its tether now dips below the pier.'
    ], [
      'A slow clock gave the striker time to gather frost.',
      'The rose reached for sun and twisted its support into an arch.',
      'A third drumbeat called for a third pennant.',
      'A waxed key left a red crescent around the keyhole.'
    ], [
      'The stack lost its copper cap. Find it wedged in the exhaust.',
      'The lamp went dark when its hanging wick slipped loose.',
      'The baker cut a sample. Which wrapped cake has a corner missing?',
      'The dial shows dusk. The innkeeper flipped the welcome board.'
    ], [
      'A crow perched on the vane and dropped a feather on the steeple.',
      'The awning lost a pole to prop up the festival tent.',
      'A muddy fox brushed a paw print onto porcelain.',
      'A taller post lifted one end of the garden door.'
    ], [
      'A soaked banner dripped rust down the bronze mouth.',
      'The wheel threw its belt. The miller tied the sails shut.',
      'A coin tossed into the well landed in the rising pail.',
      'The kite broke free. A frayed end curls around the spindle.'
    ], [
      'The bridge swings wide because the last iron loop opened.',
      'The rooster chased a moth through a broken window slat.',
      'The fountain ran dry. A starfish mosaic is visible again.',
      'The boat turned in the tide and doubled its rope around a bollard.'
    ], [
      'A frozen clock trapped its mallet halfway through a stroke.',
      'A clipped rose left an empty diamond in the lattice.',
      'The drummer borrowed a stick from the standard bearer.',
      'A bent key scratched a diagonal across the brass plate.'
    ], [
      'A swallow nested in the stack. A twig pokes through the far grate.',
      'The lamp gained a ruby taken from the hanging light.',
      'The baker packed two buns together. Seek the bulging paper seam.',
      'A cracked dial fooled the guard into posting the night notice.'
    ]
  ]
  const catalog = rows.map((row, world) => row.map((text, slot) => {
    const [front, back] = pairs[(world * 4 + slot) % pairs.length]
    return Object.freeze({ world, front, back, degrees: 180, text })
  }))
  const pick = (world, index = 0) => catalog[world]?.[((index % 4) + 4) % 4]
  const opposite = bearing => ((bearing + 180) % 360 + 360) % 360
  g.riddles = { catalog, pairs, pick, opposite }
  return g.riddles
}
