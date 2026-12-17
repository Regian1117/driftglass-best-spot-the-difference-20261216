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
    })
    if (side===1 && g.pop?.life>0) {
      const tx=165
      const ty=98+(1-g.pop.life)*8
      const metal=g.art.gradient(tx-81,ty,162,0,"#a9681b","#ffed92","#e5a32b")
      const kinds=new Set(g.pins.map(item=>item.kind))
      const ribbon=g.pop.item.verb.toUpperCase()+" · "+kinds.size+" OF "+g.kinds.length
      const score="+"+g.pop.points+" ×"+g.streak
      g.pill(c,tx,ty,162,54,metal,"#fffbe1","")
      g.pill(c,tx,ty,156,48,"#07573e","#fffbe1","")
      g.text(score,tx,ty+8,28,"#fff9de","center",true)
      g.pill(c,tx,ty+29,156,24,metal,"#543216","")
      g.pill(c,tx,ty+29,151,20,"#fff2c6","#543216",ribbon)
    }
    c.restore()
  }
  g.pin = {add,tick,draw}
}
