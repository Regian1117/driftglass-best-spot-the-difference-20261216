export function sculptBlossomPagodaWorld(kit) {
  const { anchors,B,O,L,each,sides,mark,vessel,artisan,animal,wood,gold,cream,ink,roof,leaf,sky,ground,water,accent } = workshop(kit)
  const stone = '#a49e8b', clay = '#bc6344'
  const fur = '#db6227'
  const bridge = (x,z,c) => {
    each(11,i => {
      const t = (i-5)/5
      B(x+t*.69,.26-.15*t*t,z,.145,.08,.49,c,-.39*t)
      if (i%2===0) B(x+t*.69,.39-.15*t*t,z+.22,.06,.33,.06,c)
    })
    sides(j => L(x,.57,x+j*.69,.42,z+.22,.05,c))
  }
  O(0,.03,1.17,3.61,.12,1.48,water)
  each(6,i => B((i-3)*.38,.096,1.22+.17*Math.sin(i*3),.21,.012,.036,sky))
  sides(j => {
    O(j*1.34,.12,-.18,1.1,.34,1.73,ground)
    each(4,i => O(j*(1.18+i*.17),.2,.71-i*.12,.31,.27,.38,stone))
  })
  each(3,i => {
    const w = 1.09-.21*i, y = .12+i*.74
    B(0,y+.33,0,w*1.41,.68,w*1.19,cream)
    sides(j => {
      B(j*w*.66,y+.33,0,.1,.74,w*1.26,roof)
      each(9,k => {
        const t = k/9
        B(j*w*t,y+.81-.37*t+.31*t**4,0,w*.26,.12,w*1.57,roof)
        O(j*w*t,y+.8-.37*t+.31*t**4,w*.8,.14,.14,.15,gold)
      })
    })
    B(0,y+.1,0,w*1.83,.09,w*1.4,wood)
  })
  sides(j => {
    B(j*.69,.68,1.53,.12,1.26,.14,stone)
    B(j*.69,.26,1.53,.22,.32,.22,ink)
    L(0,1.36,j*.97,1.46,1.53,.14,stone)
    O(j*.94,.94,.84,.22,.43,.21,accent)
    B(j*.94,.69,.84,.19,.14,.08,roof,.72)
    O(j*.94,.99,.95,.05,.05,.04,ink)
    O(j*1.37,.11,1.16,.45,.05,.36,leaf)
    each(6,(_,a) => O(j*1.37+.11*Math.sin(a),.18,1.16+.1*Math.cos(a),.13,.17,.13,'#ffabc4'))
    each(3,i => O(j*(1.36+.18*i),.77+i*.12,-.52,.42,.26,.41,leaf))
  })
  B(0,1.16,1.53,1.83,.08,.11,stone)
  B(.93,.21,-1,.83,.16,.72,wood)
  bridge(0,1.24,roof)
  mark('stack',-1.28,.51,.76,.51,wood,(b,o) => {
    each(3,i => b(0,(i-1)*.31,1,.28))
    sides(j => b(j*.28,0,.08,1,ink,.29,.05))
  })
  mark('dial',0,1.48,.81,.62,gold,(b,o) => {
    o(0,0,1,1)
    o(0,0,.83,.83,cream,.24,.13)
    each(12,(_,a) => b(.35*Math.sin(a),.35*Math.cos(a),.04,.1,ink,.32,.04,-a))
    b(0,.14,.06,.32,ink,.36,.04)
    b(.11,.05,.28,.06,ink,.37,.04,.38)
  })
  mark('lamp',1.43,.87,.86,.38,accent,(b,o) => {
    b(0,-.77,.16,1.17,wood)
    o(0,0,.78,.94)
    sides(j => b(j*.4,-.12,.28,.16,gold,0,.16,j*.61))
    o(.14,.25,.12,.12,ink,.31,.05)
    sides(j => b(0,j*.46,.86,.12,ink))
  })
  mark('awning',0,1.02,.99,.64,roof,(b,o,c) => {
    each(7,i => {
      b((i-3)*.27,0,.27,.18,i%2?cream:c,0,.92)
      o((i-3)*.27,-.12,.28,.34,i%2?cream:c,.42,.13)
    })
  })
  mark('post',-1.54,.42,1.05,.41,wood,(b,o) => {
    b(0,0,.48,1.23)
    o(0,.64,.69,.55,gold)
  })
  mark('vane',0,2.86,.08,.38,gold,b => {
    b(0,-.18,.09,.88)
    b(0,.08,1.34,.1)
    b(.49,.08,.37,.37,undefined,0,.18,.78)
    b(-.56,.17,.26,.43)
  })
  mark('fox',1.03,.48,1.16,.45,fur,animal)
  mark('tree',-1.45,1.14,-.1,.77,leaf,(b,o,c) => {
    b(0,-.45,.17,1.4,wood)
    each(4,i => o(.27*Math.sin(i*4),i*.21-.15,.78-i*.09,.34,c))
  })
  mark('baker',-.67,.54,1.19,.52,accent,artisan)
  mark('banner',1.27,1.45,-.77,.53,roof,b => {
    b(-.43,-.47,.09,2.64,wood)
    b(0,0,.83,1.13)
    b(0,0,.42,.42,gold,.3,.05,.78)
  })
  mark('pot',1.43,.47,-.28,.43,clay,(b,o) => {
    vessel(b,o)
    each(5,(_,a) => o(.34*Math.sin(a),.68+.22*Math.cos(a),.24,.38,leaf))
  })
  mark('gate',0,.56,-.88,.74,stone,b => {
    sides(j => b(j*.54,-.12,.2,.99))
    each(9,(_,a) => b(.54*Math.cos(a/2),.36+.54*Math.sin(a/2),.23,.21,undefined,0,.55,a/2))
  })
  mark('spire',0,2.47,-.16,.39,gold,(b,o) => {
    b(0,0,.19,1.55)
    each(3,i => o(0,i*.33-.26,.91-i*.19,.27))
  })
  mark('sign',-.96,1.24,-.96,.51,wood,b => {
    b(0,0,1.22,.73)
    sides(j => b(j*.33,.57,.06,.54,gold))
    b(0,0,.39,.39,cream,.32,.05,.78)
  })
  mark('flue',.66,2,-.39,.48,stone,b => {
    b(0,-.19,.63,1.56)
    b(0,.52,.86,.24)
    b(0,.27,.41,.19,ink,.31,.06)
  })
  mark('parcel',-1.42,.49,-.76,.49,accent,b => b(0,0,.98,.81))
  mark('urn',.83,.49,-1.1,.48,clay,vessel)
  mark('pendant',.67,1.41,-.95,.41,accent,(b,o) => {
    b(0,.64,.06,.61,ink)
    o(0,0,.85,1.04)
    b(0,-.63,.17,.32,gold)
  })
  mark('gable',0,1.94,-.79,.49,roof,b => sides(j => b(j*.32,0,.88,.24,undefined,0,.38,-j*.63)))
  mark('cask',-.64,.48,-1.31,.51,wood,(b,o) => {
    o(0,0,.95,1.17)
    sides(j => b(0,j*.36,.84,.11,ink))
  })
  return anchors
}
import { workshop } from './worldSculptureRegistry.js'
