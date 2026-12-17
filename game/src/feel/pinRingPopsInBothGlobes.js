export function pinRingPopsInBothGlobes(g) {
  const add=item=>{
    g.pins.push(item)
    g.streak++
    g.best = Math.max(g.best,g.streak)
    const points = 225+60*Math.min(g.streak,8)
    g.score += points
    g.pop = {item,points,life:1.1}
    g.notice = null
    g.sound("pin")
  }
  const tick=dt=>{
    if (g.pop) g.pop.life -= dt
    if (g.flash) g.flash.life -= dt
    for (const scar of g.scars) scar.life -= dt
  }
  const draw=(c,side)=>{
    c.save()
    c.textAlign = "center"
    c.lineJoin = "round"
    for (const scar of g.scars) {
      if (Math.cos((g.angle-scar.angle)*g.turn.rad)<.97) continue
      c.strokeStyle = scar.life>0?"#b43e28":"#97462d60"
      c.lineWidth = 2
      c.beginPath()
      c.moveTo(scar.x-4,scar.y-4)
      c.lineTo(scar.x+4,scar.y+4)
      c.moveTo(scar.x+4,scar.y-4)
      c.lineTo(scar.x-4,scar.y+4)
      c.stroke()
    }
    g.pins.forEach((item,i)=>{
      if (!item.visible) return
      const {x,y} = item
      const pop = g.pop?.item===item ? Math.max(0,g.pop.life) : 0
      const flash = g.flash?.item===item ? Math.max(0,g.flash.life) : 0
      const r = Math.min(25,item.radius)+flash*16+Math.max(0,pop-.85)*24
      const ink = "#007458"
      c.beginPath()
      c.arc(x,y,r,0,7)
      c.lineWidth = 5
      c.strokeStyle = "#fffee8"
      c.stroke()
      c.lineWidth = 2.7
      c.strokeStyle = ink
      c.stroke()
      c.beginPath()
      c.arc(x-r*.76,y-r*.73,10,0,7)
      c.fillStyle = ink
      c.fill()
      c.strokeStyle = "#ffffff"
      c.lineWidth = 1.5
      c.stroke()
      c.font = "bold 12px Arial"
      c.fillStyle = "white"
      c.fillText(i+1,x-r*.76,y-r*.73+4)
      if (side) {
        const w=14+item.verb.length*7
        const ty=y+r+8
        const tx=[x,x-w*.65,x+w*.65,x-w,x+w].find(px=>Math.abs(px)+w/2<249 &&
          g.visible.every(other=>other===item || Math.abs(other.x-px)>w/2+23 || Math.abs(other.y-ty)>34))
        if (tx!==undefined) g.pill(c,tx,ty,w,16,"#fff5d2","#00523d",item.verb.toUpperCase())
      }
      if (pop>0 && side) {
        const tx=165,ty=98+(1-pop)*8
        g.pill(c,tx,ty,157,50,"#07573e","#fffbe1","")
        g.text("+"+g.pop.points+" ×"+g.streak,tx,ty+8,28,"#fff9de","center",true)
        g.pill(c,tx,ty+29,150,21,"#ffdd83","#543216",item.verb.toUpperCase()+" · "+new Set(g.pins.map(p=>p.kind)).size+" OF "+g.kinds.length)
      }
    })
    c.restore()
  }
  g.pin = {add,tick,draw}
}
