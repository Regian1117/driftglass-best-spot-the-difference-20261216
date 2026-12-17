export function renderSnowGlobeScene(g) {
  const canvas=g.c
  const skies=new Map()
  const stands=[]
  const shadows=[]
  let table
  let glass
  const bake=(width,height,x,y,paint)=>{
    const layer=document.createElement("canvas")
    layer.width=width
    layer.height=height
    const brush=layer.getContext("2d")
    brush.translate(-x,-y)
    paint(brush)
    return layer
  }
  const prepare=(surface,paintGlass,paintStand,paintShadow)=>{
    table=surface
    glass=paintGlass
    for (const side of [0,1]) {
      stands[side]=bake(368,120,-184,420,paintStand)
      shadows[side]=bake(512,90,-256,463,paintShadow)
    }
  }
  const backdrop=paint=>{
    const key=g.level.shelf
    if (!skies.has(key)) {
      const sky=bake(480,486,-240,34,paint)
      skies.set(key,sky)
    }
    canvas.drawImage(skies.get(key),-240,34)
  }
  const pedestal=side=>{
    canvas.drawImage(stands[side],-184,420)
    g.turn.dial(canvas,0,side)
  }
  const shadow=side=>canvas.drawImage(shadows[side],-256,463)
  const shell=()=>canvas.drawImage(glass,-250,23)
  const tabletop=()=>canvas.drawImage(table,0,0)
  const fullScene=()=>{
    tabletop()
    const image=g.world.render(g.level)
    g.art.globe(0,image)
    g.art.globe(1,image)
  }
  const backdropCache=document.createElement("canvas")
  backdropCache.width=1024
  backdropCache.height=520
  const base=backdropCache.getContext("2d",{alpha:false})
  const dome=new Path2D()
  dome.arc(0,273,238,0,Math.PI*2)
  let cacheKey
  let dialKey
  const collar=side=>{
    base.drawImage(stands[side],-184,420)
    g.turn.dial(base,0,side)
  }
  const compose=()=>{
    const key=[g.level.number,Math.round(g.angle*4),g.blink>0].join("/")
    const label=g.bearing+"/"+g.hidden.length
    if (key===cacheKey && label===dialKey) return
    const rebuild=key!==cacheKey
    const image=rebuild?g.world.render(g.level):null
    if (rebuild) base.drawImage(table,0,0)
    for (const side of [0,1]) {
      base.save()
      base.translate(256+512*side,0)
      if (rebuild) {
        base.drawImage(shadows[side],-256,463)
        base.save()
        base.clip(dome)
        base.drawImage(skies.get(g.level.shelf),-240,34)
        const source=g.blink>0?1-side:side
        base.drawImage(image,source*512,0,512,480,-256,0,512,480)
        base.restore()
        base.drawImage(glass,-250,23)
      } else {
        // Replace only the opaque label area after a rear pin changes the count.
        base.beginPath()
        base.rect(-125,459,250,57)
        base.clip()
      }
      collar(side)
      base.restore()
    }
    cacheKey=key
    dialKey=label
  }
  const animate=copy=>{
    if (g.cos<.5) return
    const {ellipse}=g.art
    if (g.tell) {
      const left=g.tell.at[0]>0
      const [x,y]=g.turn.project(left?[-105,192,9]:[131,114,73])
      for (let i=0;i<6;i++) {
        const phase=(g.t*.9+i/6)%1
        canvas.globalAlpha=1-phase
        ellipse(x+(left?-1:1)*phase*43,y-phase*52,5+phase*5,5+phase*5,"#ffb917")
      }
      canvas.globalAlpha=1
    }
    if (!(copy && g.level.items[0].kind===0)) {
      for (let i=0;i<4;i++) {
        const t=(i*.25+g.t*.32)%1
        const [x,y]=g.turn.project([-105+26*t,193+63*t,9])
        canvas.globalAlpha=(1-t)*.66
        ellipse(x,y,6+t*14,6+t*11,"#fffdf4")
      }
      canvas.globalAlpha=1
    }
    if (g.level.garden || g.cos<.91) return
    const [x,y]=g.turn.project([39,52,60])
    canvas.save()
    canvas.translate(x,y)
    canvas.scale(g.cos,.945)
    canvas.rotate(g.t*.47)
    ellipse(0,0,36,36,"#623723")
    for (let i=0;i<10;i++) {
      canvas.rotate(Math.PI/5)
      canvas.fillStyle="#d39754"
      canvas.fillRect(-2,0,5,39)
      canvas.fillStyle="#ffe1a5"
      canvas.fillRect(-5,35,10,3)
    }
    ellipse(0,0,8,8,"#eea631")
    canvas.restore()
  }
  const overlay=side=>{
    const cx=256+side*512
    canvas.save()
    canvas.translate(cx,0)
    animate(g.blink>0?1-side:side)
    g.drift.draw(canvas,g.t,side)
    g.shake.spray(canvas)
    g.lamp.draw(canvas,g.t)
    g.pin.draw(canvas,side)
    g.loupe.draw(canvas,cx)
    if (side) g.drift.warning(canvas)
    canvas.restore()
  }
  const hunt=()=>{
    // The original path populates a new world's sky and handles moving bases.
    if (g.frozen || !skies.has(g.level.shelf) || g.shaking || g.bank) {
      fullScene()
    } else {
      compose()
      canvas.drawImage(backdropCache,0,0)
      // Restore the linen under the translucent workshop tray independently.
      canvas.drawImage(table,0,520,1024,120,0,520,1024,120)
      overlay(0)
      overlay(1)
    }
    if (g.aimVisible) {
      const {side}=g.keyboard.aim
      canvas.save()
      canvas.translate(side==="left"?256:768,273)
      g.keyboard.paint(canvas)
      canvas.restore()
    }
  }
  let lastAngle
  let lastStamp=-Infinity
  let lastDrawnMode
  const paint=()=>{
    const now=performance.now()
    const changed=g.mode!==lastDrawnMode
    const urgent=g.dirty || g.frozen || changed || g.angle!==lastAngle ||
      g.shaking>0 || g.pop?.life>0 || g.flash?.life>0 || g.blink>0
    if (!urgent && g.mode!=="hunt") return
    if (!urgent && lastDrawnMode==="hunt" && now-lastStamp<48) return
    g.hits.length=0
    g.draw()
    lastDrawnMode=g.mode
    lastAngle=g.angle
    lastStamp=now
    g.dirty=false
  }
  const step=dt=>{
    if (g.frozen || g.mode!=="hunt") return
    g.update(dt)
  }
  g.paint=paint
  g.step=step
  g.scene={
    bake,
    prepare,
    backdrop,
    pedestal,
    shadow,
    shell,
    tabletop,
    hunt,
    paint
  }
  return g.scene
}
