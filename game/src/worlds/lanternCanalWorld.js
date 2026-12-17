export function sculptLanternCanalWorld(kit) {
  const { anchors,B,O,L,each,sides,mark,vessel,artisan,wood,gold,cream,ink,roof,leaf,sky,ground,water,accent } = workshop(kit)
  const stone = '#858787', clay = '#bc6344'
  const arch = (x,y,z,r,c) => each(12,i => {
    const a = i*Math.PI/12, b = (i+1)*Math.PI/12
    L(x+r*Math.cos(a),y+r*Math.sin(a),x+r*Math.cos(b),y+r*Math.sin(b),z,.11,c)
  })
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
  arch(0,.09,1.03,.64,stone)
  sides(j => {
    B(j*.91,.36,.73,.58,.71,.69,stone)
    B(j*.85,.62,1.07,.42,.64,.41,stone)
    O(j*.85,1.03,1.07,.43,.43,.42,stone)
    O(j*.85,1,1.28,.24,.16,.16,cream)
    each(6,(_,a) => O(j*.85+.19*Math.cos(a),1.05+.18*Math.sin(a),1.18,.14,.16,.13,stone))
  })
  B(0,.74,0,2.24,.15,1.93,stone)
  each(2,i => {
    const y = .99+i*.69
    B(0,y,0,1.62,.65,1.32,cream)
    each(9,k => B((k-4)*.19,y,.67,.055,.61,.05,wood))
    peak(0,y+.29,0,1.07,.31,1.57,roof)
    sides(j => each(3,k => {
      const x = j*(.48+k*.28)
      O(x,y+.09,.87,.24,.32,.24,accent)
      B(x,y+.25,.87,.15,.05,.15,gold)
      B(x,y-.12,.87,.04,.15,.04,gold)
    }))
  })
  O(-.22,.16,1.58,1.62,.29,.52,wood)
  each(9,i => {
    const x = -.78+i*.14
    O(x,.32,1.57,.2,.19,.28,leaf)
    O(x,.42,1.57,.17,.18,.16,i%2?accent:cream)
  })
  L(-.84,.23,-.34,.92,1.42,.05,wood)
  mark('stack',-1.28,.51,.76,.51,wood,(b,o) => {
    each(3,i => b(0,(i-1)*.31,1,.28))
    sides(j => b(j*.28,0,.08,1,ink,.29,.05))
  })
  mark('dial',0,1.48,.81,.62,gold,(b,o) => {
    o(0,0,1,1)
    o(0,0,.83,.83,cream,.24,.13)
    o(.12,.08,.61,.61,roof,.31,.05)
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
  mark('fox',1.03,.48,1.16,.45,cream,(b,o) => {
    sides(j => b(j*.13,-.42,.06,.77,ink))
    o(0,-.04,.94,.56)
    b(.29,.32,.17,.81)
    o(.32,.73,.39,.34)
    o(.32,.87,.23,.14,roof)
    o(.37,.75,.07,.08,ink,.28,.05)
    b(.63,.69,.43,.09,gold)
  })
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
