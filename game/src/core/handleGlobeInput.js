export function handleGlobeInput(g) {
  const canvas=g.canvas
  let drag=null
  const wake=()=>{
    g.unlock()
    g.frozen=false
    g.dirty=true
  }
  const pointer=e=>{
    const rect=canvas.getBoundingClientRect()
    const px=(e.clientX-rect.left)*1024/rect.width
    const y=(e.clientY-rect.top)*640/rect.height
    const x=px-(px<512?256:768)
    const hit=g.hits.find(h=>px>=h.x && px<=h.x+h.w && y>=h.y && y<=h.y+h.h)
    return {x,y,px,hit,inside:Math.hypot(x,y-273)<=220 && y<448}
  }
  canvas.addEventListener("pointerdown",e=>{
    if (e.button!==0) return
    wake()
    canvas.setPointerCapture(e.pointerId)
    const p=pointer(e)
    if (p.hit) {
      p.hit.action()
      return
    }
    if (g.mode!=="hunt" || p.y<54 || p.y>544) return
    drag={start:p.px,last:p.px,moved:false}
  })
  canvas.addEventListener("pointermove",e=>{
    g.aimVisible=false
    const p=pointer(e)
    canvas.style.cursor=p.hit?"pointer":drag?"grabbing":"crosshair"
    if (g.mode!=="hunt" || g.frozen) return
    if (drag) {
      if (Math.abs(p.px-drag.start)>4) drag.moved=true
      if (drag.moved) g.turn.move((p.px-drag.last)*.63)
      drag.last=p.px
    } else if (p.inside) {
      g.cursor={x:p.x,y:p.y}
    }
  })
  canvas.addEventListener("pointerup",e=>{
    const p=pointer(e)
    if (drag && !drag.moved && p.inside && g.mode==="hunt") {
      g.sight.inspect(p.x,p.y)
    }
    drag=null
  })
  canvas.addEventListener("pointercancel",()=>{drag=null})
  const actions={
    h:g.lamp.light,
    z:g.loupe.toggle,
    b:()=>{g.blink=.62;g.sound("tap")},
    q:()=>g.turn.move(-9),
    e:()=>g.turn.move(9),
    " ":()=>g.sight.inspect(g.cursor.x,g.cursor.y),
    enter:()=>g.sight.inspect(g.cursor.x,g.cursor.y)
  }
  window.addEventListener("keydown",e=>{
    if (e.ctrlKey || e.metaKey || e.altKey) return
    const key=e.key.toLowerCase()
    if (e.repeat) return
    wake()
    g.keys.add(key)
    if (key==="r") return g.start(g.level.number)
    if (key==="c" || (key==="a" && (!g.zoom || g.mode!=="hunt"))) return g.archive()
    if (key==="escape" && g.mode==="shelf") return g.close()
    if (g.mode!=="hunt") return
    if (key==="s" && (!g.zoom || e.shiftKey)) return g.shake.shake()
    if (actions[key]) {
      e.preventDefault()
      actions[key]()
    }
  })
  window.addEventListener("keyup",e=>g.keys.delete(e.key.toLowerCase()))
  window.addEventListener("blur",()=>{
    g.keys.clear()
    drag=null
  })
  const pan=dt=>{
    if (!g.zoom) return
    const pressed=key=>Number(g.keys.has(key))
    const x=pressed("d")-pressed("a")
    const y=pressed("s")-pressed("w")
    if (x || y) g.loupe.pan(x*dt*155,y*dt*155)
  }
  g.input={pan}
}
