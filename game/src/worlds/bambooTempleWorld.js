export function sculptBambooTempleWorld(kit) {
  const {
    anchors, B, O, L, each, sides, mark, vessel, artisan, animal,
    wood, gold, cream, ink, roof, leaf, sky, ground, water, accent
  } = workshop(kit)
  const jade = 0x207660
  const lacquer = 0xb63728
  const moss = 0x829945

  // Bamboo screen
  sides(j => {
    each(4, i => {
      const x = j * (.84 + .11 * i)
      const z = -.79 + .24 * i
      const h = 1.25 + .28 * (i % 3)
      B(x, .2 + h / 2, z, .075, h, .08, moss)
      each(5, k => {
        const y = .32 + k * h / 5
        B(x, y, z, .1, .04, .1, jade)
        L(x, y, x + j * .17, y + .15, z, .045, leaf)
      })
    })
  })
  B(0, .39, -.26, 1.65, .36, 1.2, ground)
  B(0, .91, -.32, 1.24, .77, .87, cream)
  sides(j => B(j * .57, .93, .21, .1, .86, .11, lacquer))
  O(0, .91, .14, .73, .73, .07, ink)
  each(22, (i, a) => {
    B(.36 * Math.cos(a), .91 + .36 * Math.sin(a), .2, .09, .11, .09, wood, a)
  })

  // Three diminishing tile roofs with lifted corners
  each(3, i => {
    const y = 1.29 + i * .31
    const span = .91 - i * .19
    B(0, y, -.29, span * 1.75, .12, span * 1.31, jade)
    B(0, y + .14, -.3, span, .26, span * .81, lacquer)
    sides(j => {
      each(9, k => {
        const z = -.29 + (k - 4) * span * .16
        L(0, y + .26, j * span * .79, y, z, .11, jade)
        L(j * span * .79, y, j * span, y + .14, z, .08, jade)
      })
      O(j * span, y + .14, -.29 + span * .64, .1, .1, .1, gold)
    })
  })
  O(0, .19, .85, 2.28, .11, .81, 0x339d86)
  each(5, i => {
    O(.08 * Math.sin(i * 2), .27, .44 + i * .19, .36, .12, .23, ground)
  })
  sides(j => {
    O(j * .58, .26, .95, .29, .06, .12, accent)
    O(j * .54, .29, .95, .09, .04, .12, cream)
  })

  const lantern = (b, o, c) => {
    o(0, 0, .77, .86, c)
    sides(j => b(0, .39 * j, .53, .12, ink, .05))
    b(0, 0, .09, .57, gold, .21)
  }
  const shrine = (b, o, c) => {
    b(0, -.12, .46, .73, c)
    b(0, .21, .91, .14, jade, .05)
    o(0, .32, .56, .31, gold)
  }
  const burner = (b, o, c) => {
    o(0, -.19, .9, .55, c)
    b(0, .02, .93, .11, gold, .1)
    sides(j => b(j * .14, .24, .04, .5, wood, 0, .2, -.18 * j))
  }
  const guardian = (b, o, c) => {
    o(0, -.18, .65, .62, c)
    o(0, .21, .56, .52, cream)
    sides(j => b(j * .12, .2, .12, .04, ink, .19))
  }
  mark('stack', -.78, .68, .37, .36, ground, shrine)
  mark('dial', 0, 1.47, .36, .23, gold, lantern)
  mark('lamp', .66, 1.11, .39, .31, lacquer, lantern)
  mark('awning', -.51, 1.63, .25, .24, jade, shrine)
  mark('post', .97, .57, .58, .53, ground, shrine)
  mark('vane', 0, 2.31, -.3, .32, gold, shrine)
  mark('fox', -1.09, .48, .67, .33, cream, guardian)
  mark('tree', 1.12, 1.55, .15, .48, moss, shrine)
  mark('baker', .36, .76, .47, .41, accent, guardian)
  mark('banner', -.59, 1.06, .38, .31, lacquer, lantern)
  mark('pot', -.43, .53, .69, .42, lacquer, burner)
  mark('gate', 0, .86, .26, .48, wood, shrine)
  mark('spire', -.98, 1.94, -.51, .32, gold, shrine)
  mark('sign', .93, .97, .19, .26, cream, lantern)
  mark('flue', .41, 1.93, .09, .22, gold, burner)
  mark('parcel', -.36, .37, 1.17, .23, cream, lantern)
  mark('urn', .52, .43, 1.13, .31, jade, burner)
  mark('pendant', -.28, 1.12, .34, .17, gold, lantern)
  mark('gable', 0, 1.84, .18, .22, lacquer, lantern)
  mark('cask', -1.19, .5, .06, .31, wood, burner)
  return anchors
}

import { workshop } from './worldSculptureRegistry.js'
