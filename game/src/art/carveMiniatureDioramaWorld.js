export function carveMiniatureDioramaWorld(g, T) {
  let renderer, camera, scene, material
  const surface = document.createElement("canvas")
  surface.width = 1024
  surface.height = 480
  if (T) {
    try {
      renderer = new T.WebGLRenderer({
        canvas:surface,alpha:true,antialias:true,preserveDrawingBuffer:true
      })
      renderer.setPixelRatio(1)
      renderer.setSize(1024,480,false)
      renderer.setScissorTest(true)
      renderer.shadowMap.enabled = true
      renderer.shadowMap.autoUpdate = false
      renderer.shadowMap.type = T.BasicShadowMap
      scene = new T.Scene()
      camera = new T.OrthographicCamera(-256,256,344,-136,1,1800)
      camera.position.set(0,g.turn.tilt*900,g.turn.up*900)
      camera.lookAt(0,0,0)
      const sun = new T.DirectionalLight(0xffedcf,2.15)
      sun.position.set(-280,540,290)
      sun.castShadow = true
      Object.assign(sun.shadow.camera,{left:-270,right:270,top:310,bottom:-260,far:1200})
      sun.shadow.camera.updateProjectionMatrix()
      sun.shadow.mapSize.set(256,256)
      sun.shadow.bias = -.0005
      sun.shadow.normalBias = 1.25
      scene.add(sun,new T.HemisphereLight(0xfffaff,0xffdaba,1.78))
      material = new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
    } catch {
      renderer = null
    }
  }
  const tau = Math.PI*2
  const sculpt=(level,copy)=>{
    const faces = []
    let dir = 1
    const changes = new Map(copy?level.items.map(item=>[item.key,item.kind]):[])
    const kind = key=>changes.get(key)
    const face=(color,...points)=>{
      const vertices = points.map(([x,y,z])=>[x*dir,y,z*dir])
      faces.push({color,vertices})
    }
    const box=(x,y,z,w,h,d,color)=>{
      const a=x-w/2,b=x+w/2,e=z-d/2,f=z+d/2,t=y+h
      face(color,[a,y,f],[b,y,f],[b,t,f],[a,t,f])
      face(color,[b,y,e],[a,y,e],[a,t,e],[b,t,e])
      face(color,[a,t,f],[b,t,f],[b,t,e],[a,t,e])
      face(color,[a,y,e],[a,y,f],[a,t,f],[a,t,e])
      face(color,[b,y,f],[b,y,e],[b,t,e],[b,t,f])
      face(color,[a,y,e],[b,y,e],[b,y,f],[a,y,f])
    }
    const lathe=(x,y,z,r,h,top,color,n=12,aspect=1)=>{
      const ring = (radius,height)=>Array.from({length:n},(_,i)=>[
        x+Math.sin(i*tau/n)*radius,height,z+Math.cos(i*tau/n)*radius*aspect
      ])
      const foot = ring(r,y),head = ring(top,y+h)
      for (let i=0;i<n;i++) {
        const j=(i+1)%n
        if (top) face(color,foot[i],foot[j],head[j],head[i])
        else face(color,foot[i],foot[j],head[i])
      }
      if (top) face(color,...head)
    }
    const orb=(x,y,z,r,color,aspect=1)=>{
      lathe(x,y-r*.88,z,r*.52,r*.88,r,color,9,aspect)
      lathe(x,y,z,r,r*.72,r*.72,color,9,aspect)
      lathe(x,y+r*.72,z,r*.72,r*.28,0,color,9,aspect)
    }
    const disk=(x,y,z,r,color,n=20)=>{
      face(color,...Array.from({length:n},(_,i)=>[
        x+r*Math.cos(i*tau/n),y+r*Math.sin(i*tau/n),z
      ]))
    }
    const bar=(x,y,z,a,b,width,color)=>{
      const length = Math.hypot(a-x,b-y)||1
      const dx = (b-y)*width/length/2,dy = (x-a)*width/length/2
      face(color,[x+dx,y+dy,z],[a+dx,b+dy,z],[a-dx,b-dy,z],[x-dx,y-dy,z])
    }
    const wood="#774022",gold="#efa829",cream="#fff1c8",ink="#392322"
    const kit = {face,box,orb,disk,bar,lathe,kind,wood,gold,cream,ink,level}
    lathe(0,-34,0,172,28,197,wood,56)
    lathe(0,-9,0,195,10,199,level.ground,64)
    lathe(0,1,0,198,3,194,level.ground,64)
    lathe(55,4.2,32,62,.3,62,"#268e97",40,2.43)
    lathe(55,4.6,32,56,.3,56,"#54c4ce",40,2.38)
    for (let i=0;i<20;i++) {
      const z = i*12-83
      const x = 55+Math.sin(i*7)*28
      box(x,5,z,8+i%10,.45,2,"#a1ede1")
    }
    for (let i=0;i<32;i++) {
      const a = i*2.4
      const r = 144+(i*level.seed)%41
      const x = Math.cos(a)*r,z = Math.sin(a)*r
      if (x>0 && x<110) continue
      orb(x,6,z,5+i%7,i%2?"#bab49f":level.ground)
    }
    if (level.shelf<2) g.mill(kit)
    else g.landmark(kit)
    g.actors(kit)
    dir = -1
    g.reverse(kit)
    if (!renderer) return faces
    const xyz=[],colors=[]
    const shade = new T.Color()
    for (const {color,vertices:v} of faces) {
      shade.set(color)
      for (let j=2;j<v.length;j++) {
        xyz.push(...v[0],...v[j-1],...v[j])
        for (let k=0;k<3;k++) colors.push(shade.r,shade.g,shade.b)
      }
    }
    const geometry = new T.BufferGeometry()
    geometry.setAttribute("position",new T.Float32BufferAttribute(xyz,3))
    geometry.setAttribute("color",new T.Float32BufferAttribute(colors,3))
    geometry.computeVertexNormals()
    const mesh = new T.Mesh(geometry,material)
    mesh.castShadow = mesh.receiveShadow = true
    return mesh
  }
  const paint=(c,faces)=>{
    const visible = []
    for (const f of faces) {
      const v = f.vertices.map(g.turn.project)
      const [a,b,d] = v
      const cross = (b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])
      if (cross>=0) continue
      const depth = v.reduce((s,p)=>s+p[2],0)/v.length
      visible.push({color:f.color,v,depth})
    }
    visible.sort((a,b)=>a.depth-b.depth)
    for (const {color,v} of visible) {
      c.fillStyle = c.strokeStyle = color
      c.lineWidth = .7
      c.beginPath()
      for (const [x,y] of v) c.lineTo(x,y)
      c.closePath()
      c.fill()
      c.stroke()
      if (v[1][2]<v[0][2]-1) {
        c.fillStyle = "#55251430"
        c.fill()
      }
    }
  }
  const buffer = document.createElement("canvas")
  buffer.width = 1024
  buffer.height = 480
  const c = buffer.getContext("2d")
  let models=[],previous,angle
  let lastShadowAngle=Infinity
  const render=level=>{
    if (level===previous && angle===g.angle) return buffer
    if (level!==previous) {
      lastShadowAngle=Infinity
      if (renderer) models.forEach(m=>m.geometry.dispose())
      models = [sculpt(level,false),sculpt(level,true)]
      previous = level
    }
    angle = g.angle
    const freshShadow=Math.abs(angle-lastShadowAngle)>=5
    if (freshShadow) lastShadowAngle=angle
    c.clearRect(0,0,1024,480)
    models.forEach((mesh,i)=>{
      const x=i*512
      if (renderer) {
        renderer.setViewport(x,0,512,480)
        renderer.setScissor(x,0,512,480)
        mesh.rotation.y = angle*g.turn.rad
        scene.add(mesh)
        renderer.shadowMap.needsUpdate=freshShadow
        renderer.render(scene,camera)
        scene.remove(mesh)
      } else {
        c.save()
        c.translate(x+256,0)
        paint(c,mesh)
        c.restore()
      }
    })
    if (renderer) c.drawImage(surface,0,0)
    return buffer
  }
  g.world = {render}
}
