export function sculptAutumnVineyardWorld(kit) {
  const {
    anchors, B, O, L, each, sides, mark, vessel, artisan, animal,
    wood, gold, cream, ink, roof, leaf, sky, ground, water, accent
  } = workshop(kit)
  const ochre = 0xe4ad58
  const tile = 0xc35b32
  const grape = 0x69395c
  const barn = -.24

  B(barn, .85, -.44, 1.42, 1.32, .92, ochre)
  each(8, i => {
    B(barn, 1.51 + i * .065, -.44, 1.4 - i * .17, .07, .91, cream)
  })
  sides(j => {
    L(barn, 2.07, barn + j * .84, 1.46, .14, .09, wood)
    B(barn + j * .59, .86, .05, .09, 1.34, .12, wood)
    each(12, i => {
      const z = -.99 + .1 * i
      L(barn, 2.09, barn + j * .85, 1.48, z, .14, i % 3 ? tile : ochre)
    })
  })
  B(barn, 1.47, .08, 1.56, .1, .12, wood)

  // Grape walk
  each(4, i => {
    const x = -.97 + i * .39
    B(x, .8, .59, .075, 1.17, .08, wood)
    L(x, 1.1, x + .17, 1.33, .59, .05, wood)
    B(x, 1.36, .38, .09, .08, .82, wood)
    O(x, 1.42, .59, .42, .17, .38, i % 2 ? gold : leaf)
    each(3, k => {
      O(x + .1, 1.32 - k * .07, .74, .17 - k * .04, .11, .13, grape)
    })
  })
  B(-.36, 1.32, .59, 1.58, .07, .08, wood)

  // Cooper's terrace and creek
  B(.87, .35, -.38, .75, .33, 1, ground)
  each(3, i => {
    const x = i === 2 ? .86 : .67 + i * .38
    const y = i === 2 ? 1.02 : .69
    O(x, y, -.35, .39, .39, .74, wood)
    O(x, y, .01, .37, .37, .06, ink)
    O(x, y, .05, .31, .31, .06, ochre)
  })
  O(.61, .19, .84, .56, .08, 1.27, water)
  each(11, i => {
    const a = i * Math.PI / 10
    B(.61 + .42 * Math.cos(a), .23 + .33 * Math.sin(a), .74, .17, .18, .42, cream, a)
  })

  const vat = (b, o, c) => {
    b(0, 0, .83, .78, c)
    sides(j => b(0, j * .26, .9, .08, ink, .12))
    o(0, .39, .81, .24, grape, .06)
  }
  const bunch = (b, o, c) => {
    sides(j => o(.19 * j, .12, .47, .48, c))
    o(0, -.2, .43, .5, c, .1)
    o(.11, .39, .51, .19, leaf)
  }
  const finial = (b, o, c) => {
    b(0, -.09, .24, .82, wood)
    o(0, .27, .62, .49, c)
    b(0, -.42, .55, .16, cream)
  }
  const picker = (b, o, c) => {
    o(0, -.16, .65, .68, c)
    o(0, .22, .5, .5, cream)
    b(0, .39, .86, .12, gold, .12)
    sides(j => o(.11 * j, .22, .08, .1, ink, .2))
  }
  mark('stack', .95, .78, .22, .38, wood, vat)
  mark('dial', barn, 1.69, .2, .34, gold, bunch)
  mark('lamp', -.87, 1, .74, .29, gold, finial)
  mark('awning', -.56, 1.42, .82, .25, tile, bunch)
  mark('post', 1.17, .53, .62, .49, ochre, finial)
  mark('vane', barn, 2.26, -.39, .35, gold, finial)
  mark('fox', -.91, .42, .98, .3, tile, picker)
  mark('tree', -1.19, .87, -.41, .94, leaf, finial)
  mark('baker', -.17, .65, .85, .51, grape, picker)
  mark('banner', .37, 1.24, .19, .35, grape, bunch)
  mark('pot', -.52, .43, 1.13, .34, tile, vat)
  mark('gate', barn, .77, .12, .76, wood, vat)
  mark('spire', .72, 1.57, -.78, .62, leaf, finial)
  mark('sign', 1.17, 1.2, -.19, .37, grape, bunch)
  mark('flue', -.75, 1.94, -.7, .56, tile, finial)
  mark('parcel', .16, .37, 1.19, .27, gold, bunch)
  mark('urn', -1.22, .46, .28, .38, ochre, vat)
  mark('pendant', -.38, 1.1, .73, .22, grape, bunch)
  mark('gable', .14, 1.66, .25, .21, tile, bunch)
  mark('cask', .99, .45, .98, .38, wood, vat)
  return anchors
}

import { workshop } from './worldSculptureRegistry.js'
