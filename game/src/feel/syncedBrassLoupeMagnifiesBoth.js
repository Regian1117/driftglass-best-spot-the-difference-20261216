export function syncedBrassLoupeMagnifiesBoth(g) {
  const lens = document.createElement("canvas")
  lens.width = lens.height = 134
  const l = lens.getContext("2d")
  const toggle=()=>{
    g.zoom = !g.zoom
    if (g.zoom && g.hint?.item.visible) {
      const {x,y}=g.hint.item
      g.cursor={x,y}
      pan(0,0)
    }
    g.sound("tap")
  }
  const pan=(dx,dy)=>{
    const x = g.cursor.x+dx
    const y = g.cursor.y+dy
    const scale = Math.min(1,205/Math.max(1,Math.hypot(x,y-278)))
    g.cursor.x = x*scale
    g.cursor.y = 278+(y-278)*scale
  }
  const draw=(c,cx)=>{
    if (!g.zoom) return
    const sampleX=g.cursor.x
    const sampleY=g.cursor.y
    const x=Math.max(-175,Math.min(175,sampleX))
    const y=Math.max(128,Math.min(348,sampleY))
    const size = 134/g.optics.zoom
    l.clearRect(0,0,134,134)
    const left=cx+sampleX-size/2
    const top=sampleY-size/2
    l.drawImage(c.canvas,left,top,size,size,0,0,134,134)
    c.save()
    c.translate(x,y)
    c.rotate(-.72)
    c.fillStyle = "#68331e"
    c.fillRect(-7,61,14,54)
    c.fillStyle = "#ffcd65"
    c.fillRect(-9,67,18,12)
    c.rotate(.72)
    const metal = c.createLinearGradient(-45,-50,52,60)
    metal.addColorStop(0,"#743b1a")
    metal.addColorStop(.22,"#ffe99e")
    metal.addColorStop(.5,"#be7c24")
    metal.addColorStop(.84,"#ffdd80")
    metal.addColorStop(1,"#764020")
    c.beginPath()
    c.arc(0,0,66,0,7)
    c.strokeStyle = "#714223"
    c.lineWidth = 10
    c.stroke()
    c.strokeStyle = metal
    c.lineWidth = 7
    c.stroke()
    c.save()
    c.beginPath()
    c.arc(0,0,61,0,7)
    c.clip()
    c.drawImage(lens,-67,-67)
    c.fillStyle = "#fff9d945"
    c.beginPath()
    c.ellipse(-32,-35,22,6,-.72,0,7)
    c.fill()
    c.restore()
    g.pill(c,0,63,51,21,"#88501e","#fff5cf","2.4×")
    c.restore()
  }
  g.loupe = {
    draw,
    pan,
    toggle
  }
}
