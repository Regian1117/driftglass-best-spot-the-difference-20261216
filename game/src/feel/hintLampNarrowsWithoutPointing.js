export function hintLampNarrowsWithoutPointing(g) {
  const light=()=>{
    if (!g.hint && !g.hints) {
      g.message("No hints left for this globe")
      return
    }
    if (g.hint && g.drift.covered(g.hint.item)) {
      g.message("Shake to reveal the hinted carving")
      return
    }
    if (g.hint && g.hint.step<3) {
      g.hint.step++
      g.hint.life = 9
    } else if (g.hint) {
      g.hint = null
      return
    } else {
      const candidates=[...g.open,...g.hidden].filter(i=>!g.drift.covered(i))
      const item=candidates.find(i=>i.visible && i.depth>45) || candidates[0]
      if (!item) {
        g.message("Shake to uncover the last carving")
        return
      }
      g.hints--
      g.hint = {item,step:1,life:9}
      g.turn.face(item.back?180:0)
    }
    g.sound("hint")
    if (g.hint.step===1) g.compass.reset()
    g.compass.advance()
    const phrases = [
      "Search the glowing quarter",
      "Look inside the amber circle",
      "Compare the small details"
    ]
    g.message("Hint "+g.hint.step+"/3  ·  "+phrases[g.hint.step-1])
  }
  const tick=dt=>{
    if (!g.hint) return
    if (!g.hint.item.visible || g.drift.covered(g.hint.item)) return
    g.hint.life -= dt
    if (g.hint.life<=0) g.hint = null
  }
  const draw=(c,t)=>{
    if (!g.hint?.item.visible || g.drift.covered(g.hint.item)) return
    const {item,step} = g.hint
    const r = [0,112,87,41][step]+Math.sin(t*5)*4
    const x = step===1 ? Math.sign(item.x)*83 : item.x+6
    const y = step===1 ? (item.y<270?192:339) : item.y
    c.save()
    const light = c.createRadialGradient(x,y,0,x,y,r)
    light.addColorStop(0,"#ffdc5900")
    light.addColorStop(.8,"#ffde491a")
    light.addColorStop(1,"#ffbe2da8")
    c.fillStyle = light
    c.beginPath()
    c.arc(x,y,r,0,7)
    c.fill()
    c.strokeStyle = "#fff4bd"
    c.shadowColor="#ffad00"
    c.shadowBlur=12
    c.lineWidth = 10
    c.stroke()
    c.strokeStyle = g.frozen?"#ffb300":g.compass.read()?.tint||"#ffb300"
    c.setLineDash([8,5])
    c.lineDashOffset = -t*15
    c.lineWidth = 6
    c.stroke()
    c.restore()
  }
  g.lamp = {
    light,
    tick,
    draw
  }
}
