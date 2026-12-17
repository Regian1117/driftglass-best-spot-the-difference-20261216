export function runSnowGlobeHunt(g) {
  const c=g.c
  const ink="#4b2b1d",red="#ac3125",green="#126454",brass="#935823"
  g.clock=s=>Math.floor(Math.ceil(s)/60)+":"+String(Math.ceil(s)%60).padStart(2,"0")
  g.text=(label,x,y,size,color=ink,align="center",serif=false)=>{
    c.fillStyle=color
    c.textAlign=align
    c.font="bold "+size+"px "+(serif?"Georgia,serif":"Arial,sans-serif")
    c.fillText(label,x,y)
  }
  g.pill=(ctx,x,y,w,h,fill,color,label)=>{
    ctx.beginPath()
    ctx.roundRect(x-w/2,y-h/2,w,h,h/2)
    ctx.fillStyle=fill
    ctx.fill()
    ctx.strokeStyle="#7a411c52"
    ctx.lineWidth=1
    ctx.stroke()
    ctx.font="bold "+(h>=32?16:12)+"px Arial"
    ctx.fillStyle=color
    ctx.textAlign="center"
    ctx.fillText(label,x,y+(h>=32?5:4),w-10)
  }
  g.hit=(x,y,w,h,action)=>g.hits.push({x,y,w,h,action})
  g.button=(x,y,w,h,label,action,selected=false)=>{
    g.pill(c,x,y,w,h,selected?green:"#fff5d9",selected?"#fffceb":ink,label)
    g.hit(x-w/2,y-h/2,w,h,action)
  }
  g.message=label=>{g.notice={label,life:2.2}}
  g.close=()=>{
    g.mode=g.beforeShelf||"hunt"
    g.dirty=true
  }
  g.archive=()=>{
    if (g.mode==="shelf") return g.close()
    g.beforeShelf=g.mode
    g.mode="shelf"
    g.drawer=g.level.shelf
    g.dirty=true
  }
  g.finish=won=>{
    if (won && !g.shot) g.recordRound()
    g.won=won
    g.mode="card"
    g.sound(won?"win":"miss")
  }
  g.start=number=>{
    g.level=g.catalog[number-1]
    g.beginRound()
    g.time=g.level.duration
    g.mode="hunt"
    g.keys.clear()
    g.pins=[]
    g.unmasked=false
    g.forger.refresh()
    g.scars=[]
    g.cursor={x:0,y:273}
    g.zoom=false
    g.won=false
    g.hint=g.flash=g.pop=g.notice=null
    g.hints=2
    g.score=g.streak=g.best=g.misses=g.blink=0
    g.turn.home()
    g.sight.refresh()
    g.shake.refill()
    g.drift.restart()
    g.dirty=true
  }
  g.update=dt=>{
    g.t+=dt
    g.time=Math.max(0,g.time-dt)
    if (!g.time) return g.finish(false)
    if (g.notice) g.notice.life-=dt
    g.blink=Math.max(0,g.blink-dt)
    g.input.pan(dt)
    g.turn.update(dt)
    g.sight.refresh()
    g.shake.step(dt)
    g.weather(dt)
    g.drift.tick(dt)
    g.pin.tick(dt)
    g.lamp.tick(dt)
  }
  const header=()=>{
    const l=g.level,n=g.pins.length
    c.fillStyle="#fff9e9ec"
    c.fillRect(0,0,1024,54)
    c.fillStyle="#c39c65"
    c.fillRect(0,53,1024,1)
    g.text("DRIFTGLASS",17,28,27,ink,"left",true)
    g.text(l.name+"  ·  "+l.number+" / "+g.catalog.length,18,45,12,brass,"left")
    const left=l.count-n
    g.text(left+" LEFT",343,33,35,green,"center",true)
    g.text("of "+l.count,426,31,15,ink,"left",true)
    for (let i=0;i<l.count;i++) {
      const x=362+(i-(l.count-1)/2)*12
      g.art.ellipse(x,45,4,4,i<n?green:"#d1b68b")
      if (i>=n) g.art.ellipse(x,45,2.3,2.3,"#fff8e7")
    }
    c.strokeStyle=brass
    c.lineWidth=2.5
    c.beginPath()
    c.arc(493,29,11,0,7)
    c.moveTo(493,21)
    c.lineTo(493,29)
    c.lineTo(498,32)
    c.stroke()
    c.fillStyle=brass
    c.fillRect(489,12,8,4)
    g.text(g.clock(g.time),512,37,27,g.time<15?red:ink,"left",true)
    g.text(g.score.toLocaleString("en-US"),646,26,23,green,"center",true)
    g.text("STREAK ×"+g.streak,646,43,11,brass)
    g.button(753,27,91,30,"Hint [H]  "+(g.hint?g.hint.step+"/3":g.hints),g.lamp.light,!!g.hint)
    g.button(856,27,103,30,"Shake [S]  "+g.charges,g.shake.shake,g.safe>0)
    g.button(965,27,103,30,"Loupe [Z]",g.loupe.toggle,g.zoom)
  }
  const footer=()=>{
    c.fillStyle="#fff7e6e8"
    c.fillRect(0,520,1024,120)
    c.fillStyle="#bd935c"
    c.fillRect(0,520,1024,1)
    c.fillRect(502,526,1,78)
    c.fillRect(14,610,996,1)
    g.text("CARVER’S LOG · "+g.pins.length+" / "+g.level.count+" PINNED",16,537,13,ink,"left")
    g.text("Signed inspections clear their carver",493,537,11,brass,"right")
    for (let i=0;i<3;i++) {
      const n=g.pins.length-i
      const item=g.pins[n-1]
      if (!item) {
        if (!i) g.text("Pin a difference in either globe to collect a signature.",16,580,15,ink,"left",true)
        continue
      }
      const y=570+i*17
      g.text("#"+n,16,y,12,green,"left")
      g.text(item.verb.toUpperCase(),51,y,11,green,"left")
      g.text(item.note,149,y,13,ink,"left",true)
      g.text("Signed · "+g.forger.guild[item.witness][0]+" ✓",490,y,11,green,"right")
    }
    const signal=g.tell ? (g.tell.at[0]>0?"Chimney sparks":"Lantern glows") : "Front chimney smokes"
    const target=g.tell ? "rear "+g.tell.key : "180° back flue"
    const note=g.notice?.life>0?g.notice.label:"180° CLUE: "+signal+" → spin [Q/E] to check "+target+"!"
    g.text(note,16,554,13,green,"left")
    g.forger.tray()
    g.text(g.shelves.length+" WORLDS · "+g.catalog.length+" 3D GLOBES · "+
      g.total.toLocaleString("en-US")+" FAIR SLIPS · "+g.kinds.length+" CARVE KINDS · 5 FORGER SUSPECTS",
      15,630,13,brass,"left")
    g.button(819,625,117,24,"[A] Atlas",g.archive)
    g.button(950,625,117,24,"[C] Codex",g.archive)
  }
  g.draw=()=>{
    if (g.mode==="shelf") return g.shelf.draw()
    if (g.mode==="card") return g.card.draw()
    g.scene.hunt()
    header()
    footer()
    if (g.shot===2 && g.frozen) {
      c.fillStyle="#fff4d9"
      c.fillRect(0,522,501,87)
      g.text("12 FOUND · 4 LEFT OF 16",250,557,32,green,"center",true)
      g.text("BACK VIEW 180°",250,594,30,brass,"center",true)
    }
  }
}
