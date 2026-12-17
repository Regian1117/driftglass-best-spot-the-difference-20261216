export function setTheCollectorsTable(g) {
  let c = g.c
  const layer=paint=>brush=>{
    c=brush
    try { paint() } finally { c=g.c }
  }
  const bake=(w,h,x,y,paint)=>g.scene.bake(w,h,x,y,layer(paint))
  const paper = document.createElement("canvas")
  paper.width = 1024
  paper.height = 640
  const p = paper.getContext("2d")
  let seed = 451
  const grain=()=>{
    seed = seed*48271%2147483647
    return seed/2147483647
  }
  for (let i=0;i<86000;i++) {
    p.fillStyle = grain()<.5?"#6a39161c":"#ffffff4a"
    p.fillRect(grain()*1024,grain()*640,grain()*3+.2,.9)
  }
  p.fillStyle = "#8e502009"
  for (let i=0;i<1024;i+=3) p.fillRect(i,0,1,640)
  for (let i=0;i<640;i+=4) p.fillRect(0,i,1024,1)
  const gradient=(x,y,w,h,...colors)=>{
    const paint=c.createLinearGradient(x,y,x+w,y+h)
    colors.forEach((color,i)=>paint.addColorStop(i/(colors.length-1),color))
    return paint
  }
  const ellipse=(x,y,w,h,color)=>{
    c.fillStyle=color
    c.beginPath()
    c.ellipse(x,y,w,h,0,0,7)
    c.fill()
  }
  const tabletop=bake(1024,640,0,0,()=>{
    c.fillStyle=gradient(0,0,970,650,"#f3d7a7","#fff7e2","#f4dfbc","#eac08a")
    c.fillRect(0,0,1024,640)
    for (let i=0;i<4;i++) {
      c.save()
      c.translate(i*388,0)
      c.rotate(.57)
      c.fillStyle="#fffceb52"
      c.fillRect(0,-700,240,1500)
      c.restore()
    }
    c.drawImage(paper,0,0)
  })
  const table=g.scene.tabletop
  const backdrop=()=>g.scene.backdrop(layer(sky))
  const sky=()=>{
    c.fillStyle=gradient(0,60,0,398,g.level.sky,"#ffefd0","#fffcf0")
    c.fillRect(-240,34,480,485)
    ellipse(69,153,46,46,"#fffad9")
    for (let i=0;i<8;i++) {
      const x=i*69-243
      const y=175+44*Math.sin(i*7+g.level.shelf)
      c.fillStyle=i%2?"#8bafaf8c":"#7199997a"
      c.beginPath()
      c.moveTo(x-99,344)
      c.lineTo(x,y)
      c.lineTo(x+102,344)
      c.fill()
      c.fillStyle="#fffdf1ca"
      c.beginPath()
      c.moveTo(x,y)
      c.lineTo(x+27,y+(344-y)*.27)
      c.lineTo(x+4,y+(344-y)*.17)
      c.lineTo(x-25,y+(344-y)*.25)
      c.fill()
    }
    for (let j=0;j<40;j++) {
      const x=j*12-239
      const y=276+24*Math.sin(j*19)
      c.fillStyle="#28665f66"
      c.beginPath()
      c.moveTo(x-21,354)
      c.lineTo(x,y)
      c.lineTo(x+21,354)
      c.fill()
    }
    ellipse(0,387,256,72,"#e8e3ce")
  }
  const shell=bake(500,500,-250,23,()=>{
    const glow=c.createRadialGradient(0,273,176,0,273,238)
    glow.addColorStop(0,"#fffffa00")
    glow.addColorStop(.74,"#f9ffff2b")
    glow.addColorStop(.91,"#386e742f")
    glow.addColorStop(1,"#ffffffdc")
    ellipse(0,273,238,238,glow)
    c.lineCap="round"
    for (const [r,a,b,w,color] of [
      [219,0,7,2,"#876f4b88"],[216,3,5.4,4,"#ffffff"],
      [202,3.58,4.2,12,"#ffffffa3"],[201,4.27,4.44,6,"#ffffffe6"],
      [209,5.65,6.58,5,"#fffdebb8"],[190,2.64,3.13,3,"#ffffff85"]
    ]) {
      c.beginPath()
      c.arc(0,273,r+18,a,b)
      c.lineWidth=w
      c.strokeStyle=color
      c.stroke()
    }
  })
  const glass=g.scene.shell
  const stand=()=>{
    c.save()
    c.translate(0,117)
    c.scale(1,.78)
    const walnut=gradient(-180,0,360,0,"#512718","#b56330","#79391e","#9f5126","#4e261a")
    const brass=gradient(-180,0,360,0,"#713716","#ffdb76","#ae641e","#ffdf83","#86471b")
    ellipse(0,500,181,36,"#502515")
    ellipse(0,496,181,35,brass)
    ellipse(0,493,179,34,walnut)
    c.fillStyle=walnut
    c.fillRect(-168,455,336,42)
    ellipse(0,455,168,30,walnut)
    for (let i=0;i<6;i++) {
      c.strokeStyle=i===1?brass:"#44200f47"
      c.lineWidth=i===1?5:1
      c.beginPath()
      c.ellipse(0,448+i*6,168,29,0,0,Math.PI)
      c.stroke()
    }
    c.restore()
    g.pill(c,0,473,238,25,"#663615",brass,"")
    g.pill(c,0,473,234,21,gradient(0,462,0,22,"#fff2ac","#e9b455","#ffdf88"),brass,"")
    for (const s of [-1,1]) ellipse(s*104,473,3,3,"#80441b")
  }
  const shadow=()=>{
    for (let i=0;i<12;i++) ellipse(16,508,173+i*5,26+i*1.35,"#743b140b")
  }
  g.scene.prepare(tabletop,shell,layer(stand),layer(shadow))
  const animate=copy=>{
    if (g.cos<.5) return
    if (g.tell) {
      const left=g.tell.at[0]>0
      const [tx,ty]=g.turn.project(left?[-105,192,9]:[131,114,73])
      for (let i=0;i<6;i++) {
        const phase=(g.t*.9+i/6)%1
        c.globalAlpha=1-phase
        g.art.ellipse(tx+(left?-1:1)*phase*43,ty-phase*52,5+phase*5,5+phase*5,"#ffb917")
      }
      c.globalAlpha=1
    }
    if (!(copy && g.level.items[0].kind===0)) {
      for (let i=0;i<4;i++) {
        const t=(i*.25+g.t*.32)%1
        const [x,y]=g.turn.project([-105+26*t,193+63*t,9])
        c.globalAlpha=(1-t)*.66
        ellipse(x,y,6+t*14,6+t*11,"#fffdf4")
      }
      c.globalAlpha=1
    }
    if (g.level.garden || g.cos<.91) return
    const [x,y]=g.turn.project([39,52,60])
    c.save()
    c.translate(x,y)
    c.scale(g.cos,.945)
    c.rotate(g.t*.47)
    ellipse(0,0,36,36,"#623723")
    for (let i=0;i<10;i++) {
      c.rotate(Math.PI/5)
      c.fillStyle="#d39754"
      c.fillRect(-2,0,5,39)
      c.fillStyle="#ffe1a5"
      c.fillRect(-5,35,10,3)
    }
    ellipse(0,0,8,8,"#eea631")
    c.restore()
  }
  const globe=(side,image,small=false)=>{
    const cx=256+side*512
    c.save()
    c.translate(cx,0)
    if (!small) g.shake.offset(c)
    g.scene.shadow(side)
    c.save()
    c.beginPath()
    c.arc(0,273,238,0,7)
    c.clip()
    backdrop()
    const copy=g.blink>0?1-side:side
    c.drawImage(image,copy*512,0,512,480,-256,0,512,480)
    animate(copy)
    if (!small) {
      g.drift.draw(c,g.t,side)
      g.shake.spray(c)
    }
    c.restore()
    glass()
    g.scene.pedestal(side)
    if (small==="audit") g.pin.draw(c,side)
    if (!small) {
      g.lamp.draw(c,g.t)
      g.pin.draw(c,side)
      g.loupe.draw(c,cx)
      if (side) g.drift.warning(c)
    }
    c.restore()
  }
  g.art={table,globe,paper,gradient,ellipse}
}
