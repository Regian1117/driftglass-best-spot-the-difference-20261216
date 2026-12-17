export function sculptSkyshipDockWorld(kit) {
  const {
    anchors, B, O, L, each, sides, mark, vessel, artisan, animal,
    wood, gold, cream, ink, roof, leaf, sky, ground, water, accent
  } = workshop(kit)
  const red = 0xe3492a
  const stone = 0x777889
  const mast = -.75

  // Cliff and cross-braced mooring frame
  each(8, (i, a) => {
    const x = mast + .36 * Math.cos(a)
    const z = -.23 + .42 * Math.sin(a)
    O(x, .36, z, .51, .61, .53, stone)
    O(x, .62, z, .48, .13, .51, ground)
  })
  sides(j => {
    sides(k => {
      B(mast + j * .23, 1.22, -.25 + k * .24, .09, 1.26, .09, wood)
      L(mast + j * .23, .69, mast - j * .23, 1.57, k * .24 - .25, .06, wood)
    })
  })
  B(mast, 1.64, -.25, .76, .12, .79, wood)
  B(mast, 2, -.25, .07, .77, .07, ink)
  B(-.97, 2.31, -.25, .49, .05, .05, gold)
  each(4, i => {
    O(-.97 - i * .1, 2.24 - i * .03, -.25, .15, .19 - i * .025, .16, i % 2 ? cream : red)
  })

  // Balloon gores and suspension cables
  each(15, i => {
    const t = (i - 7) / 7.5
    const width = .9 * Math.sqrt(1 - t * t)
    O(.5 + t * .88, 1.82, .13, .26, width, width, i % 4 < 2 ? cream : red)
  })
  B(.5, 1, .13, .91, .29, .45, wood)
  B(.5, 1.15, .13, .99, .06, .5, gold)
  sides(j => {
    const x = .5 + j * .42
    L(x, 1.17, x + j * .14, 1.63, .31, .027, ink)
    O(x, 1, .42, .12, .12, .14, gold)
    each(3, i => {
      B(x, 1, .46, .05, .43, .04, ink, i * Math.PI / 3)
    })
  })
  L(-.75, 1.94, -.22, 1.78, .01, .035, wood)
  each(11, i => {
    const x = -1 + .14 * i
    B(x, .7, .58, .13, .08, .48, wood)
    if (i % 3 === 0) B(x, .82, .8, .04, .32, .04, gold)
  })
  L(-1, .96, .39, .96, .8, .025, wood)

  const cargo = (b, o, c) => {
    b(0, 0, .94, .82, c)
    sides(j => b(0, 0, .1, 1.1, cream, .15, .2, j * .83))
  }
  const beacon = (b, o, c) => {
    b(0, -.12, .2, .78, ink)
    o(0, .23, .62, .51, c, .08)
    b(0, .49, .59, .07, gold)
  }
  const wheel = (b, o, c) => {
    o(0, 0, .94, .94, c)
    o(0, 0, .72, .72, sky, .12)
    each(3, i => b(0, 0, .08, 1, ink, .2, .2, i * 1.047))
  }
  const pilot = (b, o, c) => {
    o(0, -.18, .61, .63, c)
    o(0, .22, .55, .51, cream)
    sides(j => o(.14 * j, .24, .22, .19, ink, .16))
  }
  mark('stack', -1, .92, .5, .33, wood, cargo)
  mark('dial', -.75, 1.39, .13, .35, gold, wheel)
  mark('lamp', -.43, 1.87, .1, .31, gold, beacon)
  mark('awning', .48, 1.27, .41, .3, red, cargo)
  mark('post', -1.23, .9, .22, .42, cream, beacon)
  mark('vane', .55, 2.32, .1, .25, gold, wheel)
  mark('fox', .83, .43, .94, .32, roof, pilot)
  mark('tree', -1.16, .88, -.68, .49, leaf, beacon)
  mark('baker', -.48, .97, .59, .41, ink, pilot)
  mark('banner', -.78, 2.08, -.12, .26, red, cargo)
  mark('pot', -.68, .38, 1.07, .3, red, beacon)
  mark('gate', -.76, .94, .06, .38, wood, cargo)
  mark('spire', 1.19, 1.92, .43, .28, cream, wheel)
  mark('sign', .11, .76, .88, .32, gold, wheel)
  mark('flue', 1.09, 1.24, .05, .33, ink, beacon)
  mark('parcel', .39, .41, 1.1, .32, red, cargo)
  mark('urn', -.17, .4, 1.17, .29, sky, beacon)
  mark('pendant', .51, .92, .48, .21, gold, wheel)
  mark('gable', -.12, 1.82, .53, .33, gold, wheel)
  mark('cask', 1.16, .43, .45, .44, wood, cargo)
  return anchors
}

import { workshop } from './worldSculptureRegistry.js'
