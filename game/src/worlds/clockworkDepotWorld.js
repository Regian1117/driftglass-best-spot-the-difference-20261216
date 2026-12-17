export function sculptClockworkDepotWorld(kit) {
  const {
    anchors, B, O, L, each, sides, mark, vessel, artisan, animal,
    wood, gold, cream, ink, roof, leaf, sky, ground, water, accent
  } = workshop(kit)
  const copper = 0xb66338
  const brass = 0xdba548
  const steel = 0x394657

  // Riveted engine shed
  B(-.19, .91, -.46, 1.71, 1.36, .88, copper)
  O(-.19, 1.57, -.46, 1.83, .77, .97, steel)
  each(7, i => {
    const x = -.98 + i * .26
    B(x, .93, .01, .07, 1.34, .08, brass)
    B(x, 1.42, .06, .18, .23, .05, sky)
    each(5, k => {
      O(x, .38 + k * .27, .09, .055, .055, .06, ink)
    })
  })
  B(-.19, 1.6, .07, 1.86, .09, .11, brass)

  const gear = (x, y, radius, teeth, metal, phase) => {
    const d = radius * 2
    O(x, y, .15, d, d, .16, metal)
    O(x, y, .22, d * .76, d * .76, .07, steel)
    each(teeth, (i, angle) => {
      const a = angle + phase
      const u = x + radius * Math.cos(a)
      const v = y + radius * Math.sin(a)
      B(u, v, .15, .11, .084, .15, metal, a)
      if (i % 3 === 0) L(x, y, u, v, .27, .047, metal)
    })
    O(x, y, .3, .16, .16, .11, brass)
  }
  gear(-.58, 1, .4, 15, brass, 0)
  gear(.14, 1.08, .27, 9, copper, .35)

  // Track, tender and boiler
  each(13, i => {
    B(-1.14 + i * .19, .25, .78, .1, .07, .61, wood)
  })
  sides(j => B(0, .31, .78 + .2 * j, 2.37, .06, .05, steel))
  B(-.64, .58, .78, .67, .38, .44, steel)
  O(-.64, .78, .78, .59, .19, .41, ink)
  O(.26, .69, .78, 1.11, .51, .49, copper)
  B(-.12, .89, .78, .34, .56, .46, steel)
  B(-.12, 1.19, .78, .45, .07, .54, brass)
  each(5, i => {
    const x = -.86 + i * .34
    O(x, .47, 1.02, .31, .31, .09, ink)
    O(x, .47, 1.08, .18, .18, .06, brass)
  })
  each(13, i => {
    const a = i * Math.PI / 12
    B(.83 + .41 * Math.cos(a), .63 + .79 * Math.sin(a), .33, .14, .23, .18, steel, a)
  })
  B(1.1, 1.29, -.19, .08, 2.08, .08, steel)
  L(1.1, 2.16, .68, 2.37, -.19, .1, accent)

  const gauge = (b, o, c) => {
    o(0, 0, 1, 1, brass)
    o(0, 0, .78, .78, c, .1)
    b(.09, .1, .08, .45, ink, .21, .2, -.7)
  }
  const piston = (b, o, c) => {
    b(0, 0, .54, .84, c)
    sides(j => b(0, .37 * j, .75, .15, brass, .1))
    o(0, 0, .21, .21, ink, .19)
  }
  const driver = (b, o, c) => {
    o(0, -.18, .58, .63, c)
    o(0, .19, .51, .46, cream)
    b(0, .41, .64, .17, c, .1)
    sides(j => o(.11 * j, .19, .09, .11, ink, .17))
  }
  mark('stack', -.91, 1.86, -.51, .57, steel, piston)
  mark('dial', -.19, 1.77, .14, .38, cream, gauge)
  mark('lamp', .72, .76, 1, .24, gold, gauge)
  mark('awning', -.68, 1.61, .21, .23, copper, piston)
  mark('post', 1.11, 2.17, -.06, .28, accent, gauge)
  mark('vane', -.24, 2.13, -.49, .39, brass, piston)
  mark('fox', -1.16, .46, .61, .27, roof, driver)
  mark('tree', -1.21, .81, -.59, .52, leaf, piston)
  mark('baker', -.49, 1.03, .86, .4, steel, driver)
  mark('banner', .61, 1.67, .16, .28, accent, piston)
  mark('pot', .89, .41, .98, .27, copper, piston)
  mark('gate', .83, 1.32, .5, .28, sky, gauge)
  mark('spire', .46, 1.96, -.65, .49, copper, piston)
  mark('sign', -1.13, 1.19, .23, .32, cream, gauge)
  mark('flue', .45, 1.08, .79, .41, ink, piston)
  mark('parcel', -.31, .41, 1.26, .23, wood, piston)
  mark('urn', 1.22, .56, -.36, .37, brass, piston)
  mark('pendant', -.11, .96, 1.06, .21, sky, gauge)
  mark('gable', .16, 1.47, .23, .23, gold, gauge)
  mark('cask', -1.18, .47, -.09, .36, wood, piston)
  return anchors
}

import { workshop } from './worldSculptureRegistry.js'
