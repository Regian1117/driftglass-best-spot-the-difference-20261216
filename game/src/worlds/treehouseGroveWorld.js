export function sculptTreehouseGroveWorld(kit) {
  const shelf = 13
  const root = new T.Group()
  root.userData.shelf = shelf; const [wall, roof, trim, accent, fur] = '9bab62 497534 774528 e49835 b85226'.split(' ').map(c => '#' + c)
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
  const tree=at('tree',0,.04,-.63)
  drum(tree,trim,0,1.44,0,.68,2.88,.37,9)
  for(let i=0;i<8;i++){
    const a=i*.785
    ball(tree,trim,.65*Math.cos(a),.08,.65*Math.sin(a),.81,.23,.18).rotation.y=-a
    ball(tree,i%2?roof:'#729b38',1.19*Math.cos(a),2.76+.25*Math.sin(3*a),.91*Math.sin(a),.814,.63,.69)
  }
  for(const s of sides) drum(tree,trim,s*.63,1.69,0,.226,2.32,.16).rotation.z=-s*.61
  const stack=at('stack',0,1.15,-.29)
  drum(stack,trim,0,0,0,1.39,.19)
  drum(stack,'#c08042',0,.62,0,.86,1.11,.81,10)
  const gable=at('gable',0,2.53,-.29)
  drum(gable,roof,0,0,0,1.15,.64,.23)
  const spire=at('spire',0,3.17,-.29)
  ball(spire,accent,0,0,0,.32,.43,.32)
  drum(spire,trim,0,.21,0,.39,.24,.17)
  const vane=at('vane',0,3.78,-.29)
  ball(vane,trim,0,0,0,.18,.222,.13)
  for(const s of sides) ring(vane,gold,s*.078,.04,.113,.059,.019)
  const gate=at('gate',-.44,.04,1.17)
  for(let i=0;i<11;i++){
    const h=.09+i*i*.0099,z=.85-i*.119
    box(gate,trim,0,h,z,.59,.064,.112)
    for(const s of sides) ball(gate,gold,s*.286,h+.27,z,.033,.057,.117).rotation.x=i*.127
  }
  const pendant=at('pendant',1.27,1.95,.39)
  ring(pendant,gold,0,0,0,.139)
  drum(pendant,trim,0,-.51,0,.021,.98)
  const flue=at('flue',-.64,2.49,.15)
  drum(flue,trim,0,0,0,.109,.68,.16)
  const parcel=at('parcel',1.27,.83,.39)
  box(parcel,accent,0,0,0,.5,.34,.39)
  box(parcel,gold,0,0,0,.08,.36,.41)
  const cask=at('cask',1.23,.32,-1.46)
  drum(cask,trim,0,0,0,.24,.55)
  for(const s of sides) drum(cask,dark,0,s*.18,0,.25,.055)
  const urn=at('urn',-.17,.26,1.96)
  ball(urn,gold,0,0,0,.16,.21,.16)
  drum(urn,trim,0,.195,0,.12,.07,.08)
  const dial = at('dial',0,2.04,.4)
  ball(dial,light,0,0,0,.29,.29,.055)
  ring(dial,gold,0,0,.04,.29)
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6
    box(dial,roof,.23*Math.sin(a),.23*Math.cos(a),.06,.028,.057,.025,-a)
  }
  box(dial,dark,.05,.07,.08,.035,.21,.03,-.62)
  box(dial,dark,-.06,.01,.09,.15,.035,.03)
  const awning = at('awning',0,1.73,.65)
  for(let i=-3;i<=3;i++){
    box(awning,i%2?accent:roof,i*.18,0,0,.18,.075,.58).rotation.x=.24
    ball(awning,roof,i*.18,-.077,.29,.092,.044,.185)
  }
  const post = at('post',1.65,.04,.96); drum(post,trim,0,.54,0,.066,1.08)
  drum(post,gold,0,.14,0,.135,.25,.09)
  const lamp = at('lamp',1.65,1.21,.96); drum(lamp,'#ffda77',0,0,0,.136,.27,.16,6)
  drum(lamp,roof,0,.2,0,.21,.15,.04,6)
  const banner = at('banner',-1.85,1.24,.38); drum(banner,trim,0,-.36,0,.035,1.68)
  box(banner,accent,.29,.2,0,.56,.49,.045)
  ball(banner,roof,.29,.2,0,.097,.18,.074).rotation.z=-.53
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
  drum(baker,roof,0,.715,0,.22,.17,.08)
  const fox = at('fox',1.03,.05,1.64)
  ball(fox,fur,0,.18,-.05,.132,.14,.22)
  ball(fox,fur,0,.31,.102,.14)
  for(const s of sides) drum(fox,fur,s*.087,.458,.09,.063,.14,0,5)
  ball(fox,dark,0,.276,.25,.041)
  ring(fox,fur,.114,.34,-.28,.184,.091).rotation.y=1.57
  for(const s of sides) ball(fox,dark,s*.054,.32,.216,.02)
  const pot = at('pot',-1.55,.05,1.22); drum(pot,accent,0,.152,0,.125,.3,.19)
  for(let i=-1;i<=1;i++) ball(pot,'#568538',i*.096,.37,0,.075,.17,.069).rotation.z=-i*.58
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
