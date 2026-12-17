export function sculptFunicularRidgeWorld(kit) {
  const {
    anchors, B, O, L, each, sides, mark, vessel, artisan, animal,
    wood, gold, cream, ink, roof, leaf, sky, ground, water, accent
  } = workshop(kit)
  const snow = 0xf2f8ff
  const steel = 0x43566c
  const crimson = 0xc82438
  const car = -.23

  // Stepped escarpment
  each(7, i => {
    const x = -1.08 + i * .35
    const h = .36 + i * .19
    B(x, .17 + h / 2, -.48, .39, h, .89, steel)
    O(x, h + .17, -.48, .56, .21, 1.02, snow)
    O(x, .32, .02, .5, .37, .55, sky)
  })
  sides(j => {
    const z = .4 + j * .24
    L(-1.21, .48, 1.15, 1.66, z, .08, steel)
    L(-1.21, 1.12, 1.15, 2.3, z, .024, ink)
    each(6, i => {
      const x = -1 + .38 * i
      const y = 1.05 + .5 * x
      B(x, y / 2 + .11, z, .06, y - .22, .07, steel)
      L(x, .28, x + .34, y + .16, z, .04, steel)
    })
  })
  each(16, i => {
    B(-1.12 + .14 * i, .54 + .07 * i, .4, .07, .06, .61, wood, .464)
  })

  // Passenger saloon
  B(car, 1.24, .4, .79, .55, .61, crimson)
  B(car, 1.55, .4, .9, .09, .69, steel)
  B(car, 1.62, .4, .83, .07, .64, snow)
  each(3, i => {
    const x = car + (i - 1) * .24
    B(x, 1.34, .72, .19, .22, .04, sky)
    B(x, 1.35, .75, .02, .21, .02, cream)
  })
  sides(j => {
    O(car + .27 * j, .99 + .13 * j, .71, .18, .18, .09, ink)
    B(.85 + .29 * j, 1.83, -.06, .09, .77, .11, wood)
  })
  B(.85, 1.5, -.1, .93, .17, .85, ground)
  B(.85, 2.18, -.1, 1, .13, .93, roof)
  O(.85, 2.26, -.1, 1.03, .15, .95, snow)

  const bell = (b, o, c) => {
    o(0, .07, .67, .76, c)
    b(0, -.24, .88, .13, c, .08)
    o(0, -.38, .2, .2, ink)
  }
  const signal = (b, o, c) => {
    b(0, 0, .14, 1, steel)
    o(0, .21, .6, .59, ink, .08)
    o(0, .21, .42, .41, c, .19)
  }
  const trunk = (b, o, c) => {
    b(0, 0, .91, .73, c)
    sides(j => b(.28 * j, 0, .09, .79, gold, .1))
    b(0, .4, .37, .12, ink)
  }
  const skier = (b, o, c) => {
    o(0, -.15, .62, .67, c)
    o(0, .24, .55, .51, cream)
    b(0, .23, .53, .13, ink, .2)
    o(0, .47, .26, .22, c)
  }
  mark('stack', .77, .48, .91, .39, wood, trunk)
  mark('dial', .54, 1.93, .27, .28, cream, signal)
  mark('lamp', -.56, 1.08, .81, .19, gold, signal)
  mark('awning', -.91, 1.18, -.13, .36, snow, bell)
  mark('post', -1.11, .78, .74, .56, crimson, signal)
  mark('vane', .87, 2.02, .36, .31, gold, bell)
  mark('fox', -.73, .45, .98, .31, roof, skier)
  mark('tree', -1.09, 1, -.68, .73, leaf, bell)
  mark('baker', .28, .62, .94, .45, crimson, skier)
  mark('banner', 1.19, 1.86, .35, .28, crimson, trunk)
  mark('pot', -.28, .41, 1.16, .28, steel, bell)
  mark('gate', .84, 1.74, .09, .34, wood, trunk)
  mark('spire', .13, 1.82, -.63, .65, leaf, signal)
  mark('sign', .58, 1.09, .78, .37, gold, signal)
  mark('flue', -.49, 1.78, .35, .29, steel, bell)
  mark('parcel', 1.13, .49, .59, .31, crimson, trunk)
  mark('urn', -1.27, .43, -.22, .28, gold, bell)
  mark('pendant', .05, 1.09, .81, .16, gold, bell)
  mark('gable', -.41, 1.36, -.67, .33, wood, trunk)
  mark('cask', .06, .39, 1.31, .27, wood, trunk)
  return anchors
}

import { workshop } from './worldSculptureRegistry.js'
