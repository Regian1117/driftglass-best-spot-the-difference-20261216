export function sculptBambooTempleWorld(kit) {
  const shelf = 12
  const root = new T.Group()
  root.userData.shelf = shelf; const [wall, roof, trim, accent, fur] = 'aaa98b 34654d 744731 c75a35 fff6dd'.split(' ').map(c => '#' + c)
  const gold = '#efb94e', dark = '#382d39', light = '#fff1ce'
  const materials = new Map()
  const mesh = (parent, geometry, color, x, y, z) => {
    if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({
      color, roughness: .66, metalness: color === gold ? .48 : .08
    }))
    const m = new T.Mesh(geometry, materials.get(color))
    m.position.set(x,y,z); m.castShadow = m.receiveShadow = true
    parent.add(m); return m
  }
  const box = (p,c,x,y,z,w,h,d,a=0) => { const m = mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z); m.rotation.z = a; return m }
  const drum = (p,c,x,y,z,r,h,t=r,n=12) =>
    mesh(p,new T.CylinderGeometry(t,r,h,n),c,x,y,z)
  const ball = (p,c,x,y,z,r,h=r,d=r) => { const m = mesh(p,new T.SphereGeometry(1,12,8),c,x,y,z); m.scale.set(r,h,d); return m }
  const ring = (p,c,x,y,z,r,b=.035) => mesh(p,new T.TorusGeometry(r,b,6,24),c,x,y,z)
  const sides = [-1,1]
  const anchors = new Map(); const at = (key,x,y,z) => {
    const g = new T.Group()
    g.position.set(x,y,z); g.name = g.userData.anchor = key
    anchors.set(key,g); root.add(g)
    return g
  }
  drum(root,trim,0,-.11,0,2.54,.22,2.48,32)
  drum(root,wall,0,.01,0,2.46,.06,2.46,32)
  box(root,trim,0,.92,-.6,1.98,1.74,1.46)
  for(const s of sides) drum(root,accent,s*.91,.98,.26,.085,1.89)
  const gable=at('gable',0,1.8,-.6)
  for(let i=0;i<3;i++){
    drum(gable,roof,0,i*.48,0,1.89-i*.39,.46,.76-i*.21,4).rotation.y=.785
    for(const s of sides) for(const t of sides) box(gable,gold,s*(1.26-i*.28),i*.48-.15,t*(1.26-i*.28),.29,.057,.15,s*.53)
  }
  const spire=at('spire',0,3.13,-.6)
  for(let i=0;i<5;i++) drum(spire,gold,0,i*.093,0,.206-i*.033,.12,.05)
  const pendant=at('pendant',1.07,1.34,.49)
  drum(pendant,'#977039',0,0,0,.234,.42,.131)
  ball(pendant,gold,0,-.21,0,.078)
  drum(pendant,dark,0,.31,0,.025,.31)
  const tree=at('tree',-1.56,.04,-.52)
  for(let i=0;i<5;i++){
    const x=Math.sin(i)*.29,z=i*.29-.65,h=2.21+Math.cos(i)*.62
    drum(tree,'#799737',x,h/2,z,.068,h)
    for(let j=1;j<=5;j++) drum(tree,roof,x,h*j/5,z,.078,.048)
    ball(tree,roof,x+.16,h,z,.26,.066,.085).rotation.z=.46
  }
  const vane=at('vane',0,3.69,-.6)
  ring(vane,gold,0,0,0,.158)
  const flue=at('flue',1.52,.52,-.14)
  ball(flue,'#42977a',0,-.19,0,.318,.262,.318)
  drum(flue,roof,0,.11,0,.164,.42,.086)
  const stack=at('stack',-.76,.26,.77)
  for(let i=0;i<3;i++) drum(stack,i%2?gold:roof,0,i*.146,0,.127,.145)
  box(root,'#269986',-.35,.064,1.24,2.87,.06,.64)
  for(const s of sides) ball(root,accent,s*.81,.1,1.32,.142,.046,.062)
  const gate=at('gate',-.45,.04,1.25)
  for(let i=-4;i<=4;i++) box(gate,wall,i*.18,.19-i*i*.011,0,.178,.15,.56)
  
  const parcel=at('parcel',1.83,.21,-.66)
  box(parcel,accent,0,0,0,.5,.34,.39)
  box(parcel,gold,0,0,0,.08,.36,.41)
  const cask=at('cask',1.23,.32,-1.46)
  drum(cask,trim,0,0,0,.24,.55)
  for(const s of sides) drum(cask,dark,0,s*.18,0,.25,.055)
  const urn=at('urn',-.17,.26,1.96)
  ball(urn,gold,0,0,0,.16,.21,.16)
  drum(urn,trim,0,.195,0,.12,.07,.08)
  const dial = at('dial',0,1.49,.21)
  ball(dial,light,0,0,0,.29,.29,.055)
  ring(dial,gold,0,0,.04,.29)
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6
    box(dial,roof,.23*Math.sin(a),.23*Math.cos(a),.06,.028,.057,.025,-a)
  }
  box(dial,dark,.05,.07,.08,.035,.21,.03,-.62)
  box(dial,dark,-.06,.01,.09,.15,.035,.03)
  const awning = at('awning',0,1.08,.51)
  for(let i=-3;i<=3;i++){
    box(awning,i%2?accent:roof,i*.18,0,0,.18,.075,.58).rotation.x=.24
    box(awning,light,i*.18,-.234,.26,.167,.37,.032)
  }
  const post = at('post',1.65,.04,.96); drum(post,trim,0,.54,0,.066,1.08)
  drum(post,gold,0,.14,0,.135,.25,.09)
  const lamp = at('lamp',1.65,1.21,.96); drum(lamp,'#ffda77',0,0,0,.136,.27,.16,6)
  drum(lamp,roof,0,.2,0,.21,.15,.04,6)
  const banner = at('banner',-1.85,1.24,.38); drum(banner,trim,0,-.36,0,.035,1.68)
  box(banner,accent,.29,.2,0,.56,.49,.045)
  ring(banner,gold,.29,.21,0,.144)
  const sign = at('sign',-.93,.52,1.76)
  box(sign,trim,0,-.24,0,.07,.51,.07)
  box(sign,roof,0,0,0,.62,.24,.09)
  box(sign,gold,0,0,.06,.36,.04,.03)
  box(sign,gold,.16,.015,.06,.13,.08,.04,-.6)
  const baker = at('baker',.53,.05,1.73)
  for(const s of sides){
    box(baker,dark,s*.077,.08,0,.102,.16,.16)
    ball(baker,accent,s*.17,.31,0,.065,.13,.07)
  }
  drum(baker,accent,0,.285,0,.19,.31,.12)
  ball(baker,'#edb58a',0,.55,0,.153)
  for(const s of sides) ball(baker,dark,s*.055,.56,.14,.018)
  ball(baker,'#edb58a',0,.64,0,.123)
  const fox = at('fox',1.03,.05,1.64)
  for(const s of sides) drum(fox,dark,s*.062,.14,0,.016,.28)
  ball(fox,fur,0,.31,-.06,.15,.122,.223)
  drum(fox,fur,0,.46,.1,.051,.33)
  ball(fox,fur,0,.617,.14,.098)
  ball(fox,accent,0,.7,.14,.055)
  box(fox,gold,0,.6,.33,.046,.038,.29)
  for(const s of sides) ball(fox,dark,s*.054,.63,.216,.02)
  const pot = at('pot',-1.55,.05,1.22); drum(pot,accent,0,.152,0,.125,.3,.19)
  for(let i=-1;i<=1;i++) ball(pot,'#6e9d44',i*.096,.37,0,.075,.17,.069).rotation.z=-i*.58
  for(const [key,g] of anchors){
    const changes = kit.mutations ?? kit.changes ?? kit; const mode = String(changes.get?.(key) ?? changes[key] ?? '').toLowerCase()
    if(!mode || mode==='false' || mode==='normal') continue
    const bounds = new T.Box3().setFromObject(g); const center = bounds.getCenter(new T.Vector3()).sub(g.position)
    const size = bounds.getSize(new T.Vector3()); const radius = Math.max(size.x,size.y,size.z)*.44
    if(mode.includes('tilted')) g.rotation.z=.56
    else if(mode.includes('hollowed')){
      g.clear()
      ring(g,accent,center.x,center.y,center.z,radius,radius*.22)
      ring(g,gold,center.x,center.y,center.z,radius*.78,radius*.08)
    } else if(mode.includes('patterned')){
      for(const s of [-1,0,1]){
        const band = drum(g,s?dark:gold,center.x,center.y+s*size.y*.24,center.z,.56,size.y*.14)
        band.scale.set(size.x,1,size.z)
      }
    } else {
      const frost = mode.includes('frosted')
      for(const child of g.children) child.material = new T.MeshStandardMaterial({color:frost?'#a0edff':'#fa408a'})
      if(frost) ball(g,'#ffffff',center.x,center.y+size.y*.48,center.z,size.x*.57,.09,size.z*.57)
      else g.scale.setScalar(1.32)
    }
  }
  root.userData.anchorNames = [...anchors.keys()]
  const parent = kit.root ?? kit.group ?? kit.scene ?? kit
  if(parent.isObject3D) parent.add(root)
  return root
}
import * as T from 'three'
