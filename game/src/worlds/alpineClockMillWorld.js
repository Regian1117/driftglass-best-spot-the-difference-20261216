export function sculptAlpineClockMillWorld(kit) {
  const { anchors,B,O,L,each,sides,mark,vessel,artisan,animal,wood,gold,cream,ink,roof,leaf,sky,ground,water,accent } = workshop(kit)
  const stone = '#988778', clay = '#bc6344'
  const fur = '#d96423'
  const bridge = (x,z,c) => {
    each(11,i => {
      const t = (i-5)/5
      B(x+t*.69,.26-.15*t*t,z,.145,.08,.49,c,-.39*t)
      if (i%2===0) B(x+t*.69,.39-.15*t*t,z+.22,.06,.33,.06,c)
    })
    sides(j => L(x,.57,x+j*.69,.42,z+.22,.05,c))
  }
  const peak = (x,y,z,w,h,d,c) => sides(j => {
    B(x+j*w/2,y+h/2,z,Math.hypot(w,h)+.1,.13,d,c,-j*Math.atan2(h,w))
    L(x,y+h,x+j*w,y,z+d/2,.08,wood)
  })
  O(0,.03,1.17,3.61,.12,1.48,water)
  each(6,i => B((i-3)*.38,.096,1.22+.17*Math.sin(i*3),.21,.012,.036,sky))
  sides(j => {
    O(j*1.34,.12,-.18,1.1,.34,1.73,ground)
    each(4,i => O(j*(1.18+i*.17),.2,.71-i*.12,.31,.27,.38,stone))
  })
  B(0,.87,0,1.74,1.65,1.42,cream)
  each(9,i => B(0,.23+i*.17,0,1.78,.045,1.46,wood))
  peak(0,1.54,0,1.07,.98,1.54,roof)
  sides(j => {
    each(6,i => B(.53*j,2.12,i*.27-.68,1.53,.08,.12,cream,-j*.74))
    B(.76*j,.9,.74,.12,1.63,.12,wood)
    L(0,2.39,.77*j,1.56,.75,.11,wood)
    B(.37*j,1.33,.83,.06,.42,.2,wood)
    B(1.15,.71,j*.29,.15,1.37,.13,wood)
    each(8,i => B(j*1.01,.16,.57+i*.16,.27,.21,.15,stone))
  })
  B(0,1.17,.84,1,.09,.38,wood)
  O(0,1.94,.78,.26,.28,.18,ink)
  O(.03,1.91,.87,.16,.16,.14,accent)
  B(.13,1.93,.9,.11,.04,.05,gold)
  each(14,(_,a) => {
    const x = 1.21+.46*Math.cos(a), y = .76+.46*Math.sin(a)
    L(1.21,.76,x,y,.39,.05,wood)
    B(x,y,.39,.12,.22,.43,wood,a)
  })
  O(1.21,.76,.64,.2,.2,.12,gold)
  peak(1.26,1.24,.1,.47,.27,.78,roof)
  B(-1.26,.29,.56,.86,.12,.6,wood)
  peak(-1.25,.86,.53,.48,.23,.62,wood)
  B(-.94,1.73,-.8,.12,.1,.76,wood)
  bridge(0,1.39,wood)
  mark('stack',-1.28,.51,.76,.51,wood,(b,o) => {
    each(3,i => {
      b(0,(i-1)*.31,1,.28)
      sides(j => o(j*.29,(i-1)*.31,.26,.26,cream,.29,.07))
    })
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
    each(4,i => o(.09*Math.sin(i*4),i*.24-.15,1-i*.17,.52,c))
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
