export function sculptFunicularRidgeWorld(kit) {
  const shelf = 11
  const root = new T.Group()
  root.userData.shelf = shelf; const [wall, roof, trim, accent, fur] = 'bac2bd 26505c 73442f c62b38 98664a'.split(' ').map(c => '#' + c)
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
  box(root,trim,-.58,.68,-.19,1.32,1.27,1.06)
  box(root,dark,-.58,.85,.35,.94,.58,.05)
  for(let i=-2;i<=2;i++) box(root,gold,-.58+i*.22,.86,.39,.028,.58,.04)
  const gable=at('gable',-.58,1.37,-.19)
  for(const s of sides) box(gable,roof,s*.39,.14,0,.92,.11,1.33,-s*.41)
  const stack=at('stack',-.58,1.99,-.22)
  box(stack,wall,0,0,0,.77,1.29,.76)
  const spire=at('spire',-.58,2.88,-.22)
  drum(spire,roof,0,0,0,.77,.66,0,4).rotation.y=.785
  const vane=at('vane',-.58,3.31,-.22)
  box(vane,gold,0,0,0,.053,.42,.05)
  box(vane,gold,0,.09,0,.61,.045,.055)
  box(vane,gold,.25,.09,0,.15,.15,.06,.785)
  const gate=at('gate',.75,.04,0)
  for(let i=-6;i<=6;i++){
    const h=1-i*.145
    box(gate,trim,0,h,i*.26,1,.11,.138)
    for(const s of sides) box(gate,trim,s*.32,h/2,i*.26,.074,h,.074)
  }
  for(const s of sides) box(gate,dark,s*.32,1.093,0,.07,.08,3.76).rotation.x=.509
  const pendant=at('pendant',.75,1.82,-.31)
  box(pendant,accent,0,-.18,0,.91,.51,1.11)
  box(pendant,'#82bccc',0,.25,0,.82,.42,1)
  for(const s of sides) for(let i=-1;i<=1;i++) box(pendant,accent,s*.41,.27,i*.49,.083,.46,.08)
  box(pendant,roof,0,.52,0,1,.125,1.22)
  const flue=at('flue',.75,2.49,-.33)
  drum(flue,dark,0,0,0,.13,.29,.19)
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
  const dial = at('dial',-.58,2.09,.18)
  ball(dial,light,0,0,0,.29,.29,.055)
  ring(dial,gold,0,0,.04,.29)
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6
    box(dial,roof,.23*Math.sin(a),.23*Math.cos(a),.06,.028,.057,.025,-a)
  }
  box(dial,dark,.05,.07,.08,.035,.21,.03,-.62)
  box(dial,dark,-.06,.01,.09,.15,.035,.03)
  const awning = at('awning',-.58,1.23,.65)
  for(let i=-3;i<=3;i++){
    box(awning,i%2?accent:roof,i*.18,0,0,.18,.075,.58).rotation.x=.24
    ball(awning,i%2?accent:roof,i*.18,-.084,.27,.09,.1,.04)
  }
  const post = at('post',1.65,.04,.96); drum(post,trim,0,.54,0,.066,1.08)
  drum(post,gold,0,.14,0,.135,.25,.09)
  const lamp = at('lamp',1.65,1.21,.96); drum(lamp,'#ffda77',0,0,0,.136,.27,.16,6)
  drum(lamp,roof,0,.2,0,.21,.15,.04,6)
  const banner = at('banner',-1.85,1.24,.38); drum(banner,trim,0,-.36,0,.035,1.68)
  box(banner,accent,.29,.2,0,.56,.49,.045)
  box(banner,light,.28,.19,0,.32,.09,.06)
  box(banner,light,.28,.19,0,.09,.32,.06)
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
  drum(baker,roof,0,.694,0,.19,.13,.164)
  box(baker,dark,0,.65,.135,.24,.041,.17)
  const fox = at('fox',1.03,.05,1.64)
  ball(fox,fur,0,.18,-.05,.132,.14,.22)
  ball(fox,fur,0,.31,.102,.14)
  for(const s of sides) ball(fox,fur,s*.092,.423,.09,.061)
  ball(fox,dark,0,.276,.25,.041)
  for(const s of sides) ball(fox,dark,s*.054,.32,.216,.02)
  const pot = at('pot',-1.55,.05,1.22); drum(pot,accent,0,.152,0,.125,.3,.19)
  for(let i=-1;i<=1;i++) ball(pot,'#407657',i*.096,.37,0,.075,.17,.069).rotation.z=-i*.58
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
