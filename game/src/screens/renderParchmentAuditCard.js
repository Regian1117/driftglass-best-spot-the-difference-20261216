export function renderParchmentAuditCard(g) {
  const c=g.c
  const star=(x,y,r,filled)=>{
    c.beginPath()
    for (let i=0;i<10;i++) {
      const a=Math.PI*i/5
      const radius=i%2?r*.49:r
      c.lineTo(x+radius*Math.sin(a),y-radius*Math.cos(a))
    }
    c.closePath()
    c.fillStyle=filled?"#efa52b":"#e3cda1"
    c.fill()
    c.strokeStyle="#5b311b"
    c.lineWidth=3
    c.stroke()
  }
  const draw=()=>{
    g.art.table()
    const win=g.won
    const stars=win?Math.max(1,3-Number(g.misses>0)-Number(g.misses>3)):0
    const n=g.pins.length
    c.save()
    c.shadowColor="#703a2559"
    c.shadowBlur=22
    c.shadowOffsetY=7
    c.fillStyle="#fff7dc"
    c.fillRect(26,18,972,600)
    c.restore()
    c.drawImage(g.art.paper,0,0)
    c.strokeStyle="#c99143"
    c.lineWidth=1
    c.strokeRect(36,28,952,580)
    c.strokeRect(40,32,944,572)
    const old=g.angle,target=g.target,blink=g.blink,pop=g.pop
    g.blink=0
    g.pop=null
    g.text(g.level.name,230,71,29,"#78411e","center",true)
    for (const angle of [0,180]) {
      g.turn.home(angle)
      g.sight.refresh()
      c.save()
      c.translate(102,angle?286:51)
      c.scale(.49,.49)
      g.art.globe(0,g.world.render(g.level),"audit")
      c.restore()
      g.text(angle?"BACK":"FRONT",75,angle?438:205,11,"#734326")
    }
    g.blink=blink
    g.pop=pop
    g.turn.home(old)
    g.target=target
    g.sight.refresh()
    c.fillStyle="#cb9c58"
    c.fillRect(405,51,1,487)
    g.text("DRIFTGLASS    /    INSPECTION  N° "+g.level.number,694,65,15,"#925229")
    c.font="bold 48px Georgia,serif"
    c.fillStyle=win?"#146754":"#a83928"
    const rank=stars===3?"S":stars===2?"A":"B"
    c.fillText(win?"ALL "+n+" PINNED · "+rank+"-RANK":"TIME’S UP",694,118,548)
    for (let i=0;i<3;i++) star(493+i*50,158,i===1?24:20,i<stars)
    g.text(g.score.toLocaleString("en-US")+" PTS",798,170,37,"#794120","center",true)
    const summary=g.misses+" MISSES    ·    "+g.clock(g.time)+" LEFT    ·    BEST STREAK x"+g.best
    g.text(summary,694,208,16,"#6a4229")
    c.fillStyle="#cb9c58"
    c.fillRect(422,222,545,1)
    g.level.items.forEach((item,i)=>{
      const x=438+Math.floor(i/10)*269
      const y=246+i%10*26
      const done=g.pins.includes(item)
      g.art.ellipse(x,y-5,11,11,done?"#17725b":"#ad4434")
      g.text(i+1,x,y-1,12,"#fffbe2")
      c.font="bold 15px Georgia,serif"
      c.textAlign="left"
      c.fillStyle=done?"#57351e":"#ae3728"
      c.fillText(item.note,x+17,y,230)
    })
    c.fillStyle="#cb9c58"
    c.fillRect(422,495,545,1)
    const [name,role]=g.forger.guild[g.level.culprit]
    const seal=(g.unmasked?"FORGER UNMASKED":"FORGER")+" · "+name+" THE "+role+(g.unmasked?" · +500 BONUS":"")
    g.pill(c,694,520,505,34,"#9d4123","#fff2c1",seal.toUpperCase())
    g.button(267,573,203,44,"Turn Again  [R]",()=>g.start(g.level.number))
    g.button(512,573,231,46,"Next Globe   →",()=>g.start(g.level.number%g.catalog.length+1),true)
    g.button(757,573,203,44,"Shelf  [A]",g.archive)
  }
  g.card={draw}
}
