export function sculptTreehouseGroveWorld(kit) {
  const {
    anchors, B, O, L, each, sides, mark, vessel, artisan, animal,
    wood, gold, cream, ink, roof, leaf, sky, ground, water, accent
  } = workshop(kit)
  const bark = 0x68412e
  const fern = 0x64934b
  const berry = 0xd54b35
  const oak = -.28

  // Twisted bole and radial root flares
  each(9, i => {
    const x = oak + .09 * Math.sin(i * .72)
    const w = .87 - i * .055
    O(x, .36 + .18 * i, -.26, w, .61, w, bark)
  })
  each(10, (i, a) => {
    const x = Math.cos(a)
    const z = Math.sin(a)
    O(oak + .46 * x, .29, -.26 + .49 * z, .55, .27, .56, wood)
    L(oak, 1.18, oak + .78 * x, 1.86, -.26 + .2 * z, .17, bark)
    O(oak + .73 * x, 1.89 + .13 * z, -.32 + .48 * z, .76, .53, .68, i % 2 ? leaf : fern)
  })

  const balcony = (x, y, z, width) => {
    each(9, i => {
      B(x + (i - 4) * width / 9, y, z, width / 10, .08, .61, wood)
    })
    sides(j => {
      const end = x + j * width * .45
      L(x, y - .34, end, y, z, .07, bark)
      B(end, y + .14, z + .27, .05, .33, .05, wood)
    })
    B(x, y + .28, z + .27, width, .04, .04, wood)
    O(x, y - .06, z + .26, width, .16, .23, fern)
  }
  balcony(-.41, .94, .34, 1.19)
  balcony(.19, 1.53, .24, .92)
  B(-.42, 1.29, .01, .81, .69, .5, wood)
  B(.13, 1.89, -.17, .55, .63, .54, wood)
  O(.13, 2.19, -.17, .84, .32, .79, bark)

  // Sagging rope walk to the lookout
  B(1.1, .61, .38, .29, .86, .48, bark)
  each(10, i => {
    const x = .14 + i * .11
    const y = .83 + .006 * (i - 4) ** 2
    B(x, y, .4, .1, .06, .39, wood)
    sides(j => {
      B(x, y + .24, .4 + j * .19, .12, .035, .035, cream)
      if (i % 3 === 0) B(x, y + .12, .4 + j * .19, .03, .27, .03, wood)
    })
  })
  each(6, i => {
    const x = -.96 + i * .21
    const y = .39 + .07 * (i % 2)
    B(x, .32, .89, .07, .24, .08, cream)
    O(x, y, .89, .23, .14, .21, berry)
  })

  const nut = (b, o, c) => {
    o(0, -.08, .72, .82, c)
    o(0, .22, .87, .39, bark, .07)
    b(0, .43, .12, .2, wood)
  }
  const window = (b, o, c) => {
    o(0, 0, .99, .99, bark)
    o(0, 0, .77, .77, c, .13)
    b(0, 0, .09, .81, wood, .21)
    b(0, 0, .81, .09, wood, .21)
  }
  const sprite = (b, o, c) => {
    o(0, -.13, .66, .72, c)
    o(0, .19, .57, .48, cream)
    sides(j => o(j * .13, .19, .09, .12, ink, .19))
    o(0, .41, .75, .24, c, .09)
  }
  mark('stack', -.86, .61, .49, .36, wood, nut)
  mark('dial', .13, 1.93, .19, .39, sky, window)
  mark('lamp', -.91, 1.32, .59, .27, gold, nut)
  mark('awning', -.47, 1.65, .39, .37, fern, nut)
  mark('post', 1.1, 1.24, .43, .39, gold, nut)
  mark('vane', .13, 2.36, -.17, .24, gold, nut)
  mark('fox', .66, .47, .92, .35, roof, sprite)
  mark('tree', -1.12, .89, -.47, .66, leaf, nut)
  mark('baker', -.13, 1.24, .69, .43, berry, sprite)
  mark('banner', .59, 1.81, .52, .29, accent, nut)
  mark('pot', -.41, .42, 1.17, .29, berry, nut)
  mark('gate', -.53, 1.27, .34, .49, gold, window)
  mark('spire', -.71, 2.19, -.24, .41, wood, nut)
  mark('sign', .95, .62, .73, .29, cream, window)
  mark('flue', .46, 2.15, -.51, .35, bark, nut)
  mark('parcel', .18, .39, 1.21, .29, gold, nut)
  mark('urn', -1.14, .46, .56, .34, sky, nut)
  mark('pendant', .28, 1.33, .59, .22, gold, nut)
  mark('gable', -.95, 1.84, .34, .28, cream, window)
  mark('cask', 1.21, .43, -.23, .38, wood, nut)
  return anchors
}

import { workshop } from './worldSculptureRegistry.js'
