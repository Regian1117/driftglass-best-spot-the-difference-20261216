export function sculptBotanicalDomeWorld(kit) {
  const { anchors,B,O,L,each,sides,mark,vessel,artisan,animal,wood,gold,cream,ink,roof,leaf,sky,ground,water,accent } = workshop(kit)
  const stone = '#9a998b', clay = '#bc6344'
  const fur = '#b68152'
  const arch = (x,y,z,r,c) => each(12,i => {
    const a = i*Math.PI/12, b = (i+1)*Math.PI/12
    L(x+r*Math.cos(a),y+r*Math.sin(a),x+r*Math.cos(b),y+r*Math.sin(b),z,.11,c)
  })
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
  O(0,.23,0,2.41,.33,2.01,stone)
  O(0,1.38,0,1.89,1.62,1.57,sky)
  each(14,(_,a) => {
    const x = Math.cos(a), z = Math.sin(a)
    B(x,.86,z*.83,.07,1.23,.07,wood)
    each(10,i => {
      const t = i*Math.PI/20
      O(x*Math.cos(t),1.44+.81*Math.sin(t),.83*z*Math.cos(t),.13,.19,.13,wood)
    })
    O(x*.58,1.05,z*.53,.34,.19,.37,leaf)
    B(x*.39,.73,z*.38,.06,.86,.06,wood)
  })
  each(3,i => O(0,2.2+i*.11,0,.85-i*.23,.18,.85-i*.23,gold))
  sides(j => {
    arch(.51*j,.72,.79,.45,wood)
    B(.53*j,.62,.8,.04,.82,.04,gold)
    O(1.32*j,.47,.29,.53,.55,.54,clay)
    each(7,i => {
      const t = (i-3)*.19
      L(1.32*j,.65,1.32*j+t,.99-t*t,.31,.065,leaf)
      O(1.32*j+t,.99-t*t,.31,.14,.21,.12,leaf)
    })
    O(.91*j,.13,1.46,.53,.13,.2,accent)
    O(1.13*j,.15,1.46,.23,.08,.31,cream)
    O(.75*j,.18,1.52,.05,.06,.04,ink)
    each(4,i => O(.68+j*.12,1.47-i*.13,-.96,.14,.16,.13,accent))
  })
  bridge(0,1.34,stone)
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
    each(8,(_,a) => {
      b(.32*Math.cos(a),.37+.23*Math.sin(a),.72,.12,c,0,.19,a)
      o(.13*Math.cos(a),.23+.09*Math.sin(a),.15,.18,wood,.16)
    })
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
    each(5,(_,a) => o(.29*Math.sin(a),.29*Math.cos(a),.42,.42))
    o(0,0,.33,.33,gold,.29,.1)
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
