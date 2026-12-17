export function sculptObservatoryTowerWorld(kit) {
  const {
    anchors, B, O, L, each, sides, mark, vessel, artisan, animal,
    wood, gold, cream, ink, roof, leaf, sky, ground, water, accent
  } = workshop(kit)
  const granite = 0x858399
  const brass = 0xdba650
  const night = 0x30375e

  // Fluted drum and concentric cornices
  B(0, .34, -.2, 1.2, .4, 1, granite)
  each(24, (i, a) => {
    const x = .64 * Math.cos(a)
    const z = .64 * Math.sin(a) - .2
    B(x, .9, z, .21, 1.24, .21, granite)
    B(x, 1.49, z, .24, .09, .24, brass)
    B(x, .43, z, .25, .14, .25, cream)
    if (i % 3 === 0) {
      B(x * 1.12, 1.13, z * 1.12, .12, .31, .12, night)
    }
  })
  O(0, 1.52, -.2, 1.48, 1.27, 1.48, night)
  each(12, i => {
    const a = i * .125
    const y = 1.53 + .63 * Math.sin(a)
    const z = -.2 + .74 * Math.cos(a)
    B(0, y, z, .19, .11, .12, ink)
    sides(j => O(.12 * j, y, z, .07, .12, .13, brass))
  })
  L(.04, 1.78, .94, 2.23, .32, .15, brass)
  L(.78, 2.15, .89, 2.21, .33, .23, ink)
  O(.95, 2.23, .33, .13, .21, .21, sky)

  // Zodiac stair
  each(5, i => {
    B(0, .23 + i * .06, 1.13 - i * .13, 1 - i * .07, .12, .2, granite)
  })
  sides(j => {
    B(j * .34, .84, .61, .1, .73, .13, cream)
    L(j * .45, 1.19, 0, 1.4, .62, .09, brass)
  })
  each(12, (i, a) => {
    O(.26 * Math.cos(a), .27, .97 + .15 * Math.sin(a), .05, .05, .05, gold)
  })
  each(9, i => {
    const x = -.96 + .09 * Math.sin(i)
    O(x, .19, -.8 + i * .22, .37, .09, .36, water)
    O(x - .21, .28, -.8 + i * .22, .2, .25, .21, leaf)
  })

  const star = (b, o, c) => {
    each(3, i => b(0, 0, .13, 1, c, 0, .3, i * Math.PI / 3))
    o(0, 0, .34, .34, cream, .1)
  }
  const orbit = (b, o, c) => {
    o(0, 0, 1, 1, c)
    o(0, 0, .78, .78, night, .1)
    b(0, .12, .07, .57, gold, .2, .2, -.5)
  }
  const column = (b, o, c) => {
    b(0, 0, .48, .9, c)
    b(0, .4, .76, .14, brass, .05)
    o(0, -.38, .72, .2, cream)
  }
  const watcher = (b, o, c) => {
    o(0, -.17, .68, .68, c)
    o(0, .22, .57, .52, cream, .1)
    sides(j => o(j * .12, .23, .1, .14, ink, .25))
    b(0, .46, .59, .11, c, .13)
  }
  mark('stack', -.6, .4, .89, .28, wood, column)
  mark('dial', 0, 1.31, .73, .31, brass, orbit)
  mark('lamp', .53, 1, .78, .26, gold, star)
  mark('awning', -.48, 1.42, .53, .25, roof, star)
  mark('post', .88, .52, .78, .41, granite, column)
  mark('vane', 0, 2.29, -.2, .27, brass, star)
  mark('fox', -1.17, .56, .59, .32, night, watcher)
  mark('tree', 1.1, .67, -.45, .62, leaf, column)
  mark('baker', .63, .68, .95, .39, night, watcher)
  mark('banner', -.69, 1.08, .38, .3, accent, star)
  mark('pot', -.85, .39, -.82, .24, roof, column)
  mark('gate', 0, .82, .6, .54, wood, orbit)
  mark('spire', -.56, 1.96, -.36, .44, gold, column)
  mark('sign', 1.09, .83, .23, .33, brass, orbit)
  mark('flue', .61, 1.7, -.54, .39, granite, column)
  mark('parcel', -.35, .42, 1.18, .21, accent, star)
  mark('urn', .77, .42, -.89, .29, sky, column)
  mark('pendant', -.34, .94, .78, .19, sky, star)
  mark('gable', -.29, 1.73, .49, .24, cream, orbit)
  mark('cask', 1.21, .4, .55, .31, wood, column)
  return anchors
}

import { workshop } from './worldSculptureRegistry.js'
