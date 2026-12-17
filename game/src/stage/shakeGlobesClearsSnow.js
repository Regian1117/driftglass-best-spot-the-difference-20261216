export function shakeGlobesClearsSnow(g) {
  const particles = Array.from({length:68},(_,i)=>({
    heading: i*2.39996,
    radius: 44+(i*17)%137,
    start: 365+(i%5)*7,
    rise: 90+(i*29)%211
  }))
  const shake=()=>{
    if (g.shaking>0) return
    if (g.charges<1) {
      g.message("Shake recharges in "+Math.ceil(g.recharge)+"s")
      return
    }
    g.charges--
    g.safe = 8
    g.drift.restart()
    g.shaking = 1
    g.sound("snow")
    g.message("Glass cleared for eight seconds")
  }
  const step=dt=>{
    g.shaking = Math.max(0,g.shaking-dt*1.45)
    if (g.charges<2) {
      g.recharge -= dt
      if (g.recharge<=0) {
        g.charges++
        g.recharge = 12
      }
    }
  }
  const spray=c=>{
    if (!g.shaking) return
    const t = 1-g.shaking
    c.save()
    c.lineCap = "round"
    c.strokeStyle = g.level.garden?"#ffe1ea":"#ffffff"
    c.globalAlpha = g.shaking
    for (const p of particles) {
      const a = p.heading+t*6
      const x = p.radius*Math.sin(a)
      const y = p.start-p.rise*Math.sin(t*2.4)
      c.lineWidth = 2+p.radius%3
      c.beginPath()
      c.moveTo(x,y)
      c.lineTo(x-11*Math.cos(a),y+7)
      c.stroke()
    }
    c.restore()
  }
  const offset=c=>{
    const amount = g.shaking
    c.translate(9*amount*Math.sin(32*amount)+(g.snow?.offsetX||0),
      4*amount*Math.cos(27*amount)+(g.snow?.offsetY||0))
  }
  const refill=()=>{
    g.charges = 2
    g.safe = 0
    g.recharge = 12
    g.shaking = 0
    g.flurry = 0
    g.slide = 0
    g.bank = 0
    g.buried = null
  }
  g.shake = {
    shake,
    step,
    spray,
    offset,
    refill
  }
}
