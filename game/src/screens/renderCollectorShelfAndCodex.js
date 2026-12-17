export function renderCollectorShelfAndCodex(g) {
  const c=g.c
  const thumbs=[]
  const prepare=()=>{
    if (thumbs.length===g.shelves.length) return
    const limit=g.shot?g.shelves.length:thumbs.length+1
    const old=g.level,angle=g.angle,target=g.target
    g.turn.home()
    for (let i=thumbs.length;i<limit;i++) {
      g.level=g.catalog[i*12]
      const image=g.world.render(g.level)
      const thumb=document.createElement("canvas")
      thumb.width=216
      thumb.height=222
      const ctx=thumb.getContext("2d")
      c.save()
      c.fillStyle=g.art.gradient(0,0,0,222,"#80411e","#be733c","#f5bc72")
      c.fillRect(0,0,216,222)
      c.scale(.44,.44)
      c.translate(-10,-39)
      g.art.globe(0,image,true)
      c.restore()
      ctx.drawImage(c.canvas,0,0,216,222,0,0,216,222)
      thumbs.push(thumb)
    }
    g.level=old
    g.turn.home(angle)
    g.target=target
    if (thumbs.length<g.shelves.length) {
      // The compositor clears dirty after drawing. Request the next tile afterward.
      queueMicrotask(()=>{
        if (g.mode==="shelf") g.dirty=true
      })
    }
  }
  const swatch=(i,changed,x,y)=>{
    c.save()
    c.translate(x,y)
    const colors=["#b74927","#146f66","#ba7729","#7b4128"]
    const color=colors[(i+(changed?1:0))%4]
    g.art.ellipse(0,12,13,3,"#76402130")
    if (changed && [0,4].includes(i)) {
      c.strokeStyle="#a35d39"
      c.setLineDash([2,2])
      c.strokeRect(-5,-11,10,22)
    } else if ([1,15,9].includes(i)) {
      g.art.ellipse(0,0,12,12,color)
      g.art.ellipse(0,0,9,9,"#fff0c3")
      c.strokeStyle="#603522"
      c.lineWidth=2
      c.beginPath()
      c.moveTo(0,-7)
      c.lineTo(0,0)
      c.lineTo(changed?-6:6,4)
      c.stroke()
    } else if (i===6) {
      c.scale(changed?-1:1,1)
      g.art.ellipse(-3,3,9,7,"#dc5919")
      g.art.ellipse(4,-3,8,7,"#fa7722")
      c.fillStyle="#b3421b"
      c.beginPath()
      c.moveTo(-2,-5)
      c.lineTo(-1,-14)
      c.lineTo(5,-6)
      c.fill()
      g.art.ellipse(9,0,5,3,"#fff5ce")
      g.art.ellipse(6,-5,1.6,1.6,"#422214")
      g.art.ellipse(13,-1,2,2,"#422214")
    } else if ([5,13,19].includes(i)) {
      c.scale(changed?-1:1,1)
      c.fillStyle="#794327"
      c.fillRect(-2,-9,4,21)
      c.fillStyle=color
      c.fillRect(-10,-8,15,7)
      c.beginPath()
      c.moveTo(3,-13)
      c.lineTo(14,-5)
      c.lineTo(3,3)
      c.fill()
    } else if ([3,17].includes(i)) {
      for (let j=-2;j<=2;j++) {
        c.fillStyle=j%2?"#ffdc96":color
        c.fillRect(j*5-2,-7,5,14)
      }
    } else {
      c.fillStyle=color
      c.fillRect(-5,changed?-6:-11,10,changed?18:23)
      g.art.ellipse(0,changed?-6:-10,8,4,color)
      c.fillStyle="#f7bd4d"
      c.fillRect(-6,0,12,3)
      if (changed && i%2===0) c.fillRect(7,-4,4,16)
    }
    c.restore()
  }
  const draw=()=>{
    prepare()
    g.art.table()
    c.font="bold 44px Georgia,serif"
    c.fillStyle="#67351e"
    c.textAlign="center"
    c.fillText(g.shelves.length+" WORLDS · "+g.catalog.length+" GLOBES · "+
      g.total.toLocaleString("en-US")+" SLIPS · "+g.kinds.length+" KINDS · 5 FORGERS",512,46,986)
    for (let row=0;row<4;row++) {
      const y=60+row*124
      c.fillStyle=g.art.gradient(0,y,0,150,"#80411e","#be733c","#f5bc72")
      c.fillRect(16,y,576,119)
      for (let j=0;j<20;j++) {
        c.fillStyle="#572a1214"
        c.fillRect(16,y+j*6,576,1)
      }
      c.fillStyle="#643016"
      c.fillRect(12,y+118,584,6)
      for (let i=0;i<4;i++) {
        const index=row*4+i,x=88+144*i
        if (thumbs[index]) c.drawImage(thumbs[index],x-49,y,98,101)
        else {
          g.art.ellipse(x,y+51,43,43,"#ffe9bd")
          g.art.ellipse(x,y+50,39,39,"#fff4d9")
          g.text(g.catalog[index*g.editions].roman,x,y+57,20,"#986431","center",true)
        }
        const selected=index===g.drawer
        g.pill(c,x,y+106,138,21,selected?"#116355":"#fee6b1",
          selected?"#ffffff":"#623316",g.shelves[index][0])
        g.hit(x-71,y,142,119,()=>{g.drawer=index;g.sound("tap")})
      }
    }
    g.text("Carve Codex",811,85,28,"#78321f","center",true)
    const labels=["Chimney","Clock","Streetlamp","Awning","Bridge post","Vane","Fox",
      "Pine","Baker","Bell","Barrel","Rail","Finial","Sign","Brickwork",
      "Clock rim","Flame","Canopy","Post","Crown","Flue","Parcel","Urn","Pendant",
      "Bell patina","Hoops","Gate","Spire","Steeple","Window","Pattern","Trunk"]
    g.kinds.forEach(([verb],i)=>{
      const x=615+Math.floor(i/16)*202,y=105+i%16*29
      swatch(i,false,x+14,y)
      swatch(i,true,x+48,y)
      g.text(labels[i],x+70,y-1,15,"#57301e","left",true)
      g.text(verb.toUpperCase(),x+70,y+13,10,"#9b4f33","left")
    })
    g.text("Choose a globe  ·  "+g.shelves[g.drawer][0],24,574,19,"#69301c","left",true)
    for (let i=0;i<12;i++) {
      const n=g.worlds[g.drawer].first+i
      g.button(49+i*63,605,56,34,String(n),()=>g.start(n))
    }
    g.button(893,606,190,36,"Return to hunt   [A]",g.close)
  }
  g.shelf={draw}
}
