export function snowDriftBuriesUnmarkedSlips(g) {
  const flakes = []
  for (let i=1;i<=90;i++) {
    flakes.push({
      x: (i*271.29)%430-215,
      y: (i*143.27)%442,
      speed: 9+i%19,
      size: .65+(i*7%11)*.14,
      phase: i*2.37
    })
  }
  const restart=()=>{
    g.bury = 18-g.level.tier*2
    g.buried = null
    g.bank=0
    g.slide=0
    g.flurry=0
  }
  const avalanche=()=>{
    g.safe=0
    g.bank=1
    g.flurry=1
    g.bury=Math.max(0,g.bury-4)
    g.slide=0
  }
  const shift=degrees=>{
    g.slide=Math.max(-145,Math.min(145,g.slide-degrees*1.2))
    if (Math.abs(g.slide)>90) {
      g.buried=null
      g.bury=Math.max(5,g.bury)
      g.bank*=.89
    }
  }
  const tick=dt=>{
    g.flurry=Math.max(0,g.flurry-dt*.85)
    g.slide*=Math.exp(-dt*.75)
    g.bank=Math.max(0,g.bank-dt*.09)
    if (g.safe > 0) {
      g.safe = Math.max(0,g.safe-dt)
      return
    }
    g.bury = Math.max(0,g.bury-dt)
    if (!g.bury && !g.buried) g.buried = g.open[0]
  }
  const draw=(c,t,side)=>{
    const pink = g.level.garden
    const gust = Math.max(g.shaking,g.flurry,g.storm?.gust||0)
    c.save()
    c.beginPath()
    c.arc(0,273,235,0,7)
    c.clip()
    if (g.bank) {
      c.globalAlpha=.65*g.bank
      for (let i=-4;i<=4;i++) {
        g.art.ellipse(g.slide+i*61,422+Math.sin(i*5)*22,101,106,
          pink?"#ffc8db":"#f9ffff")
      }
    }
    c.fillStyle = pink ? "#ffb2c1" : "#fff8db"
    for (const f of flakes) {
      const phase = t+f.phase
      const x = f.x + Math.sin(phase)* (7+gust*77)
      const y = 62+(f.y+t*f.speed+gust*440)%442+gust*56*Math.cos(phase*4)
      if (x*x+(y-280)**2>215**2 || y>431) continue
      c.globalAlpha = .82+.17*Math.sin(phase)
      const radius=f.size*(1.22+.28*Math.cos(phase)+gust*.85)
      c.beginPath()
      c.ellipse(x,y,radius*(pink?2:1),radius,phase,0,7)
      c.fill()
      if (radius>2 && !pink) {
        c.fillRect(x-4,y-.6,8,1.2)
        c.fillRect(x-.6,y-4,1.2,8)
      }
    }
    c.restore()
    c.globalAlpha = 1
    const item = g.buried || g.open[0]
    if (!side || !item?.visible || g.safe) return
    const fullness = Math.max(0,1-g.bury/(18-g.level.tier*2))
    const height = 13+fullness**3*34
    const base = item.y+20
    c.save()
    c.translate(g.slide*.24,0)
    c.strokeStyle="#af4736"
    c.lineWidth=1.6
    c.setLineDash([3,4])
    c.beginPath()
    c.moveTo(item.x,base+4)
    c.quadraticCurveTo(item.x,426,0,440)
    c.stroke()
    c.fillStyle = pink ? "#d56a85" : "#9abac9"
    c.beginPath()
    c.ellipse(item.x,base,32,7,0,0,7)
    c.fill()
    c.fillStyle = g.art.gradient(0,base-height,0,height+5,"#ffffff",pink?"#ffc6cf":"#fffefa",pink?"#d57994":"#94bfd5")
    c.beginPath()
    c.moveTo(item.x-34,base)
    c.bezierCurveTo(item.x-20,base-height*1.5,item.x+21,base-height*1.3,item.x+34,base)
    c.quadraticCurveTo(item.x,base+9,item.x-34,base)
    c.fill()
    c.restore()
  }
  const warning=c=>{
    const text = g.safe ? "CLEAR  "+g.clock(g.safe) :
      g.bury ? "BURIES IN  "+g.clock(g.bury) : "BURIED   ·   S  SHAKE"
    g.pill(c,0,437,206,24,g.safe?"#126a5c":"#a72f27","#fffae5",g.bury&&!g.safe?text+" · [S] SHAKE":text)
  }
  g.drift = {restart,tick,draw,warning,shift,avalanche,covered:item=>item===g.buried}
}
