export function slipsHideRoundTheBack(g) {
  const refresh=()=>{
    g.visible = []
    g.hidden = []
    for (const item of g.level.items) {
      const [x,y,depth] = g.turn.project(item.at)
      const outward = (item.back ? -1 : 1) * g.cos
      const within = x*x + (y-282)**2 < 218**2
      item.x = x
      item.y = y
      item.depth = depth
      const radial = item.at[2]*g.cos-item.at[0]*g.sin
      const sideView = Math.abs(g.cos)<.4
      item.visible = within && (sideView ? radial>8 : outward>0 && (outward>.8 || radial>-18))
      if (item.visible) g.visible.push(item)
      else if (!g.pins.includes(item)) g.hidden.push(item)
    }
    g.open = g.visible.filter(item => !g.pins.includes(item))
    if (!g.open.length && g.hidden.length && Math.abs(g.cos)<.8) {
      const next=g.hidden.reduce((a,b)=>a.depth>b.depth?a:b)
      if (!g.keys.has("q") && !g.keys.has("e") && Math.abs(g.target-g.angle)<1) {
        g.turn.home(next.back?180:0)
        return refresh()
      }
    }
    g.tell=g.pins.length>=10 && g.level.items.find(i=>i.back && !g.pins.includes(i))
  }
  const closest=(x,y)=>{
    let best = null
    let distance = Infinity
    for (const item of g.visible) {
      const dx = x - item.x
      const dy = y - item.y
      const score = Math.hypot(dx,dy)
      if (score > item.radius || score >= distance) continue
      distance = score
      best = item
    }
    return best
  }
  const inspect=(x,y)=>{
    const near=g.clicks.candidates({x,y:y-273})[0]
    const item = closest(x,y) || (near?.gap<=5/g.optics.inspect(false)?near.slip.item:null)
    if (item && g.pins.includes(item)) {
      g.flash = {item,life:.36}
      g.sound("tap")
      return
    }
    if (item && g.drift.covered(item)) {
      g.message("Shake [S] to uncover this carving")
      g.sound("snow")
      return
    }
    if (!item) {
      const judgment=g.judge({type:"miss",x,y,distance:near?.distance,radius:near?.slip.item.radius})
      if (judgment.graceUsedThisClick) {
        g.message("Close call · Streak saved")
        return
      }
      g.time = Math.max(0,g.time-5)
      g.misses++
      g.streak = 0
      g.drift.avalanche()
      g.scars.push({x,y,angle:g.angle,life:.7})
      g.sound("miss")
      g.message("Avalanche −5s  ·  Turn or shake")
      return
    }
    g.judge({type:"find",id:item.key,distance:Math.hypot(x-item.x,y-item.y),radius:item.radius})
    g.pin.add(item)
    g.forger.refresh()
    refresh()
    g.drift.restart()
    g.hint = null
    if (!g.open.length && g.hidden.length) {
      g.message("Turn the globes to see the other side")
    }
    if (g.pins.length === g.level.items.length) {
      g.finish(true)
    }
  }
  g.sight = {
    refresh,
    closest,
    inspect
  }
}
