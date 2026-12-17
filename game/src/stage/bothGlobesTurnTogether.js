export function bothGlobesTurnTogether(g) {
  const rad = Math.PI / 180
  const tilt = Math.sin(24*rad)
  const up = Math.sqrt(1 - tilt * tilt)
  const wrap = a => ((a % 360) + 360) % 360
  const move=degrees=>{
    g.target += degrees
    g.drift.shift(degrees)
    g.hint = null
  }
  const face=angle=>{
    g.target += wrap(angle - g.target + 180) - 180
  }
  const update=dt=>{
    const direction = Number(g.keys.has("e")) - Number(g.keys.has("q"))
    if (direction) move(direction * dt * 112)
    g.angle += (g.target - g.angle) * (1 - Math.exp(-dt * 14))
    if (Math.abs(g.target - g.angle) < .12) g.angle = g.target
    const a = rad * g.angle
    g.sin = Math.sin(a)
    g.cos = Math.cos(a)
    g.bearing = wrap(Math.round(g.angle))
  }
  // Coordinates are shared by the turntable, the depth test and the lenses.
  const project=([x,y,z])=>{
    const forward = z * g.cos - x * g.sin
    return [
      x * g.cos + z * g.sin,
      344 - y * up + forward * tilt,
      y * tilt + forward * up
    ]
  }
  const dial=(c,x,copy)=>{
    const a = g.bearing
    const side = Math.cos(a * rad) >= 0 ? "FRONT" : "BACK"
    c.save()
    c.translate(x,487)
    c.strokeStyle="#fbd577"
    c.beginPath()
    c.ellipse(0,-5,142,15,0,.35,Math.PI-.35)
    c.stroke()
    c.lineWidth = 1
    for (let i=-8; i<=8; i++) {
      const d = i * 7 - (a % 5) * 1.4
      c.fillStyle = "#f8ce77"
      c.fillRect(d,4-d*d*.00065,1,i % 3 ? 3 : 6)
    }
    c.fillStyle = "#ffe5a5"
    c.beginPath()
    c.moveTo(-4,-2)
    c.lineTo(4,-2)
    c.lineTo(0,4)
    c.fill()
    c.font = "bold 11px Georgia"
    c.textAlign = "center"
    c.fillStyle="#432312"
    c.font="bold 13px Georgia"
    c.fillText((copy?"TWIN COPY":"ORIGINAL")+" · "+side+" "+a+"°",0,-10)
    c.font="bold 11px Arial"
    c.fillStyle="#fff1be"
    c.fillText("TURN [Q/E] · "+g.hidden.length+" ROUND BACK",0,26)
    c.restore()
  }
  const home=(a=0)=>{
    g.target = a
    g.angle = a
    update(0)
  }
  home()
  g.turn = {
    move,face,update,project,dial,home,
    tilt,up,rad
  }
}
