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
      if (x*x+(y-273)**2>207**2 || y>431) continue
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
    const height=12+fullness**2*31
    const crest=421-height
    const drift=g.slide*.13
    const tip=Math.min(155,Math.max(-130,item.x))
    c.save()
    const ridge=()=>{
      c.moveTo(-110,425)
      c.bezierCurveTo(-70,429,tip-24,crest+10,tip,crest+9)
      c.bezierCurveTo(33+drift,crest+5,83+drift,429,125,395)
      c.quadraticCurveTo(154,383,188,362)
    }
    c.beginPath()
    ridge()
    c.bezierCurveTo(161,426,82,457,0,453)
    c.quadraticCurveTo(-80,451,-110,425)
    c.fillStyle=g.art.gradient(0,crest,0,460-crest,"#fffefaed",
      pink?"#ffdae6d9":"#e1f5ffc9",pink?"#cd718f77":"#72a4bf88")
    c.fill()
    c.beginPath()
    ridge()
    c.strokeStyle="#fffefa"
    c.lineWidth=3
    c.stroke()
    for (let i=0;i<15;i++) {
      const x=10+i*11
      const y=418-x*x*.0016+Math.sin(t*2+i)*4
      if (Math.hypot(x,y-273)>210) continue
      c.fillStyle="#ffffff"
      c.fillRect(x-2,y,5,1)
      c.fillRect(x,y-2,1,5)
    }
    c.strokeStyle="#bd352d"
    c.lineWidth=2
    c.setLineDash([4,4])
    c.beginPath()
    c.moveTo(item.x,item.y+16)
    c.quadraticCurveTo(tip,416,tip*.55,431)
    c.stroke()
    if (g.buried===item) {
      g.art.ellipse(item.x,item.y+5,28,23,pink?"#ffd3df":"#ebf8ff")
    }
    c.restore()
  }
  const warning=c=>{
    const text = g.safe ? "CLEAR  "+g.clock(g.safe) :
      g.bury ? "BURIES IN  "+g.clock(g.bury) : "BURIED   ·   S  SHAKE"
    g.pill(c,0,437,206,24,g.safe?"#126a5c":"#a72f27","#fffae5",g.bury&&!g.safe?text+" · [S] SHAKE":text)
  }
  g.drift = {restart,tick,draw,warning,shift,avalanche,covered:item=>item===g.buried}
}
