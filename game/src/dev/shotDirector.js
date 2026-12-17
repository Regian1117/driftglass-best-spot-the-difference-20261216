export function shotDirector(g) {
  const query=new URLSearchParams(location.search)
  const shot=Number(query.get("shot"))
  g.shot=shot
  const seed=Number(query.get("seed"))||1
  const arrange=(indices,seconds,burial)=>{
    if (new Set(indices).size!==indices.length) throw Error("Duplicate staged pin")
    if (seconds>g.level.duration) throw Error("Invalid staged clock")
    for (const i of indices) g.pin.add(g.level.items[i])
    g.pop.life=.92
    g.forger.refresh()
    g.time=seconds
    g.bury=burial
    g.sight.refresh()
  }
  const mill=()=>{
    g.start(1)
    g.turn.home(28)
    arrange([0,1,2,3,4,5],76,11)
    if (g.suspects.length!==2 || g.open.length!==3) {
      throw Error("Mill evidence does not match the log")
    }
  }
  const blossom=()=>{
    g.start(21)
    g.turn.home(180)
    arrange([0,1,2,3,4,5,6,7,8,10,12,13],58,8)
    const item=g.level.items[9]
    g.hint={
      item,
      step:2,
      life:8
    }
    g.cursor={
      x:item.x,
      y:item.y
    }
    g.zoom=true
    g.hints=1
  }
  const shelf=()=>{
    g.start(1)
    g.archive()
  }
  const certificate=()=>{
    g.start(21)
    const indices=g.level.items.map((_,i)=>i)
    arrange(indices,44,10)
    g.forger.accuse(g.level.culprit)
    if (g.score!==10100 || !g.unmasked) {
      throw Error("Certificate bonus mismatch")
    }
    g.finish(true)
  }
  const views=new Map([
    [1,mill],
    [2,blossom],
    [3,shelf],
    [4,certificate]
  ])
  if (views.has(shot)) {
    views.get(shot)()
    g.t=2.2+seed*.35
    g.frozen=true
  } else {
    g.start(1)
    g.t=0
  }
  g.dirty=true
}
