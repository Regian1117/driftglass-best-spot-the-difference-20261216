export function sculptAuroraGlacierWorld(kit) {
  const shelf = 15
  const root = new T.Group()
  root.userData.shelf = shelf; const [wall, roof, trim, accent, fur] = 'c0e6eb 35507b 65424a cf5652 f4fafc'.split(' ').map(c => '#' + c)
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
  box(root,wall,0,.86,-.55,2.31,1.64,1.35)
  for(const s of sides){
    box(root,trim,s*.96,.85,.15,.11,1.64,.12)
    box(root,dark,s*.66,.94,.15,.38,.55,.05)
    box(root,gold,s*.66,.94,.19,.045,.55,.046)
  }
  const gable=at('gable',0,1.68,-.55)
  for(const s of sides) box(gable,roof,s*.65,.24,0,1.47,.14,1.85,-s*.38)
  const stack=at('stack',0,.04,-1.49)
  for(let i=-3;i<=3;i++){
    const h=1.52+1.19*Math.cos(i*.78)
    drum(stack,i%2?'#60cada':'#8be4f9',i*.46,h/2,.06*i*i,.49,h,.347,6)
    drum(stack,light,i*.46,h+.46,.06*i*i,.35,.93,0,6)
  }
  const spire=at('spire',1.53,.04,-.24)
  for(let i=-1;i<=1;i++){
    const h=i?1.52:2.44
    drum(spire,'#63becf',i*.29,h/2,i*.26,.36,h,.22,5)
    drum(spire,wall,i*.29,h+.34,i*.26,.22,.68,0,5)
  }
  const flue=at('flue',-.87,2.09,-.36)
  box(flue,trim,0,0,0,.28,.93,.29)
  box(flue,light,0,.46,0,.37,.13,.39)
  const vane=at('vane',0,3.91,-1.49)
  for(let i=0;i<4;i++) box(vane,gold,0,0,0,.045,.61,.061,.785*i)
  const pendant=at('pendant',.89,1.29,.39)
  drum(pendant,gold,0,.23,0,.017,.47)
  drum(pendant,'#77deff',0,-.11,0,.114,.37,0,5)
  box(root,'#56b7cb',-.4,.052,1.26,2.62,.046,.55)
  const gate=at('gate',-.45,.04,1.25)
  for(let i=-4;i<=4;i++) box(gate,wall,i*.18,.19-i*i*.011,0,.178,.15,.56)
  for(const s of sides) ring(gate,light,0,-.54,s*.27,.79,.065)
  const tree=at('tree',-1.65,.04,-1.08)
  drum(tree,trim,0,.38,0,.1,.76)
  for(let i=0;i<3;i++) drum(tree,'#32756b',0,.68+i*.31,0,.48-i*.084,.79,0,7)
  const parcel=at('parcel',1.83,.21,-.66)
  box(parcel,accent,0,0,0,.5,.34,.39)
  box(parcel,gold,0,0,0,.08,.36,.41)
  const cask=at('cask',1.23,.32,-1.46)
  drum(cask,trim,0,0,0,.24,.55)
  for(const s of sides) drum(cask,dark,0,s*.18,0,.25,.055)
  const urn=at('urn',-.17,.26,1.96)
  ball(urn,gold,0,0,0,.16,.21,.16)
  drum(urn,trim,0,.195,0,.12,.07,.08)
  ring(urn,trim,0,.17,0,.17,.025)
  drum(urn,gold,.158,.062,0,.056,.21,.038).rotation.z=-.91
  const dial = at('dial',0,1.77,.29)
  ball(dial,light,0,0,0,.29,.29,.055)
  ring(dial,gold,0,0,.04,.29)
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6
    box(dial,roof,.23*Math.sin(a),.23*Math.cos(a),.06,.028,.057,.025,-a)
  }
  box(dial,dark,.05,.07,.08,.035,.21,.03,-.62)
  box(dial,dark,-.06,.01,.09,.15,.035,.03)
  const awning = at('awning',0,1.35,.52)
  for(let i=-3;i<=3;i++){
    box(awning,i%2?accent:roof,i*.18,0,0,.18,.075,.58).rotation.x=.24
    ball(awning,light,i*.18,-.08,.28,.118,.103,.089)
  }
  const post = at('post',1.65,.04,.96); drum(post,trim,0,.54,0,.066,1.08)
  drum(post,gold,0,.14,0,.135,.25,.09)
  const lamp = at('lamp',1.65,1.21,.96); drum(lamp,'#ffda77',0,0,0,.136,.27,.16,6)
  drum(lamp,roof,0,.2,0,.21,.15,.04,6)
  const banner = at('banner',-1.85,1.24,.38); drum(banner,trim,0,-.36,0,.035,1.68)
  box(banner,accent,.29,.2,0,.56,.49,.045)
  ball(banner,gold,.29,.2,0,.12,.12,.05)
  for(let i=0;i<4;i++) box(banner,gold,.29,.2,0,.408,.026,.065,i*.785)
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
  ball(baker,light,0,.62,-.064,.218,.22,.16)
  drum(baker,roof,0,.727,0,.157,.15,.092)
  const fox = at('fox',1.03,.05,1.64)
  ball(fox,fur,0,.18,-.05,.132,.14,.22)
  ball(fox,fur,0,.31,.102,.14)
  for(const s of sides) drum(fox,fur,s*.087,.458,.09,.063,.14,0,5)
  ball(fox,dark,0,.276,.25,.041)
  ball(fox,fur,.166,.18,-.15,.094,.107,.251).rotation.x=.67
  for(const s of sides) ball(fox,dark,s*.054,.32,.216,.02)
  const pot = at('pot',-1.55,.05,1.22); drum(pot,accent,0,.152,0,.125,.3,.19)
  for(let i=-1;i<=1;i++) ball(pot,'#78afca',i*.096,.37,0,.075,.17,.069).rotation.z=-i*.58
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
