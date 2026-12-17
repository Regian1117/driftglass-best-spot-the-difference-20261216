export function sculptAuroraGlacierWorld(kit) {
  const {
    anchors, B, O, L, each, sides, mark, vessel, artisan, animal,
    wood, gold, cream, ink, roof, leaf, sky, ground, water, accent
  } = workshop(kit)
  const frost = 0xe5faff
  const turquoise = 0x36bdc6
  const mint = 0x81f4cc
  const polar = 0x344c81

  // Wind-cut ice along both banks
  sides(j => {
    each(6, i => {
      const x = j * (.93 + .19 * Math.sin(i * .6))
      const z = -.77 + .26 * i
      const h = 1.24 - .16 * i + .23 * (i % 2)
      B(x, .21 + h / 2, z, .32, h, .38, turquoise, -.13 * j)
      O(x + j * .06, .2 + h, z, .39, .18, .42, frost)
      L(x, .3, x + j * .13, h, z + .2, .04, mint)
    })
  })
  each(12, i => {
    const x = .19 + .22 * Math.sin(i * .51)
    const z = -.89 + .19 * i
    O(x, .2, z, .68, .09, .43, sky)
    O(x + .1, .24, z, .26, .03, .09, frost)
  })

  const tower = (x, z, h, width) => {
    B(x, .25 + h / 2, z, width, h, width, sky)
    B(x, h + .24, z, width * 1.18, .1, width * 1.18, frost)
    sides(j => {
      B(x + j * width * .31, h, z + width / 2, .05, .32, .05, polar)
      L(x + j * width * .45, h + .29, x, h + .71, z, .09, mint)
    })
    each(5, i => {
      const size = width * (1 - i * .19)
      B(x, h + .31 + i * .09, z, size, .11, size, turquoise)
    })
  }
  B(0, .68, -.44, 1.57, .89, .72, polar)
  tower(0, -.53, 1.48, .61)
  sides(j => tower(.61 * j, -.32, 1.03, .39))
  each(7, i => {
    B(-.72 + i * .24, 1.15, -.03, .13, .21, .18, frost)
  })

  // Log lodge and snow-covered rafters
  each(6, i => {
    B(-.71, .34 + i * .095, .43, .74, .088, .61, wood)
  })
  sides(j => {
    const end = -.71 + j * .45
    each(8, i => {
      L(-.71, 1.19, end, .84, .08 + i * .1, .11, frost)
    })
    L(-.71, 1.15, end, .8, .82, .08, roof)
  })

  // Solstice plaza
  O(.56, .29, .69, .92, .17, .91, polar)
  each(12, (i, a) => {
    O(.56 + .38 * Math.cos(a), .39, .69 + .38 * Math.sin(a), .07, .05, .07, gold)
  })
  L(.56, .38, .74, .68, .69, .05, gold)

  const sun = (b, o, c) => {
    each(4, i => b(0, 0, .08, 1, c, 0, .2, i * Math.PI / 4))
    o(0, 0, .54, .54, gold, .1)
    o(0, 0, .32, .32, cream, .2)
  }
  const prism = (b, o, c) => {
    b(0, -.13, .53, .69, c)
    b(0, .21, .4, .4, mint, .04, .7, Math.PI / 4)
    b(-.13, -.09, .07, .49, frost, .16)
  }
  const chest = (b, o, c) => {
    b(0, 0, .89, .74, c)
    sides(j => b(.29 * j, 0, .08, .78, gold, .12))
    b(0, .34, .95, .12, frost, .08)
  }
  const explorer = (b, o, c) => {
    o(0, -.17, .68, .64, c)
    o(0, .19, .71, .61, frost)
    o(0, .17, .49, .39, cream, .13)
    sides(j => o(.11 * j, .19, .09, .11, ink, .24))
  }
  mark('stack', -.99, .42, .91, .29, wood, chest)
  mark('dial', .56, .53, .91, .29, mint, sun)
  mark('lamp', -.39, .72, .86, .22, gold, sun)
  mark('awning', .61, 1.21, -.04, .25, polar, chest)
  mark('post', 1.08, .61, .68, .46, turquoise, prism)
  mark('vane', 0, 2.34, -.53, .28, gold, sun)
  mark('fox', -.39, .43, 1.18, .34, frost, explorer)
  mark('tree', -1.14, 1.09, .27, .58, leaf, prism)
  mark('baker', .05, .63, .61, .44, accent, explorer)
  mark('banner', -.59, 1.29, .01, .29, accent, chest)
  mark('pot', .03, .37, 1.22, .26, roof, chest)
  mark('gate', 0, .71, .02, .68, turquoise, prism)
  mark('spire', .91, 1.72, -.69, .49, sky, prism)
  mark('sign', .91, .99, .33, .28, cream, sun)
  mark('flue', -.94, 1.19, .31, .38, roof, chest)
  mark('parcel', .84, .39, 1.03, .25, accent, chest)
  mark('urn', 1.23, .54, -.28, .35, mint, prism)
  mark('pendant', 0, 1.39, -.12, .29, frost, sun)
  mark('gable', -.71, .88, .88, .26, gold, sun)
  mark('cask', -.71, .49, .86, .33, wood, chest)
  return anchors
}

import { workshop } from './worldSculptureRegistry.js'
