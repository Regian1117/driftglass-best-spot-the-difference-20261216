export function deduceForgerFromCarveHabits(g) {
  const guild=[
    ["Bram","Gilder","#bf7620",[9,15,16,24,27]],
    ["Sora","Joiner","#246b88",[0,4,11,18,22,23,26]],
    ["Otto","Clocksmith","#704584",[1,5,6,13,19,28]],
    ["Ivy","Tailor","#227451",[3,8,14,17,21,30]],
    ["Milo","Glassblower","#c14c32",[2,7,10,12,20,25,29,31]]
  ]
  const master=kind=>guild.findIndex(person=>person[3].includes(kind))
  // A master can sign an inspection only on someone else's counterfeit.
  // Copies of the forger's own specialty get a second guild inspector.
  for (const level of g.catalog) {
    const culprit=master(level.items[(level.number+4-level.shelf)%level.count].kind)
    level.culprit=culprit
    const inspectors=guild.map((_,i)=>i).filter(i=>i!==culprit)
    const used=new Set()
    level.items.forEach((item,i)=>{
      const expert=master(item.kind)
      const backup=inspectors[(level.number+i)%4]
      const missing=inspectors.find(index=>!used.has(index))
      const remaining=level.count-i
      item.witness=remaining===4-used.size ? missing :
        expert===culprit ? backup : expert
      used.add(item.witness)
    })
    if (used.size!==4 || used.has(culprit)) throw Error("Invalid guild ledger")
  }
  const refresh=()=>{
    g.cleared=new Set(g.pins.map(item=>item.witness))
    g.suspects=guild.map((_,i)=>i).filter(i=>!g.cleared.has(i))
  }
  const accuse=index=>{
    if (g.mode!=="hunt" || g.unmasked || !g.suspects.includes(index)) return
    if (!g.pins.length || index!==g.level.culprit) {
      g.time=Math.max(0,g.time-4)
      g.message("−4s · Inspect more guild signatures")
      g.sound("miss")
      return
    }
    g.unmasked=true
    g.score+=500
    g.message("+500 FORGER UNMASKED · "+guild[index][0])
    g.sound("win")
  }
  const drawPortrait=(c,index,x,y,w,h,status)=>{
    const [name,role,coat]=guild[index]
    const clear=status==="CLEARED"
    const ink=clear?"#746c62":"#402416"
    c.save()
    c.translate(x,y)
    c.fillStyle=clear?"#e4dfd2":"#fff5ce"
    c.strokeStyle=clear?"#b6afa3":"#b58420"
    c.beginPath()
    c.roundRect(0,0,w,h,7)
    c.fill()
    c.stroke()
    c.save()
    c.translate(20,27)
    if (clear) c.globalAlpha=.55
    const oval=g.art.ellipse
    oval(0,17,16,13,coat)
    oval(0,0,13,15,index%2?"#df9961":"#f6bd85")
    oval(0,-11,14,7,ink)
    c.fillStyle=coat
    if (index===2) c.fillRect(-11,-23,22,14)
    else oval(index-2,-14,12+index,6+index,coat)
    if (index===0) oval(0,-20,4,4,"#ffc52a")
    if (index===3) oval(10,-14,5,5,"#ffd6a1")
    c.fillStyle=ink
    c.fillRect(-15,-11,30,3)
    for (const s of [-1,1]) {
      if (index===2 || index===4) {
        oval(5*s,-2,6,6,"#77431e")
        oval(5*s,-2,4,4,"#b3e2df")
      }
      oval(5*s,-2,1.6,2,ink)
      if (!index) oval(4*s,6,5,2,ink)
    }
    c.fillStyle=ink
    c.fillRect(-3,7,6,1)
    c.fillStyle="#ffdfa1"
    c.fillRect(-7,16,14,11)
    c.restore()
    g.text(name,64,17,14,ink,"center",true)
    g.text(role,65,31,9,ink)
    g.text(status,65,48,9,clear?"#993c2c":"#10634f")
    if (clear) {
      oval(30,44,10,10,"#aa392a")
      g.text("×",30,49,15,"white")
    }
    c.restore()
  }
  const tray=()=>{
    const count=g.cleared.size
    const heading=g.unmasked?"FORGER UNMASKED · "+guild[g.level.culprit][0]:
      "WHO CARVED THE FAKE?  ·  "+count+" CLEARED  ·  "+(5-count)+" LEFT"
    g.text(heading,758,538,13,"#165e4e")
    guild.forEach((_,i)=>{
      const left=510+100*i
      const clear=g.unmasked?i!==g.level.culprit:g.cleared.has(i)
      drawPortrait(g.c,i,left,545,96,59,clear?"CLEARED":g.unmasked?"GUILTY":"SUSPECT")
      if (!clear && !g.unmasked) g.hit(left,545,96,59,()=>accuse(i))
    })
  }
  g.forger={guild,refresh,accuse,drawPortrait,tray}
}
