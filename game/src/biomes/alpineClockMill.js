export function raiseTheClockMill(g) {
  g.mill = kit=>{
    const {level:L,face,lathe,box,orb,disk,bar,kind,wood,gold,cream,ink} = kit
    const garden = L.shelf===1
    const landmark=L.shelf>=2
    const frame = garden?"#c43b20":wood
    const snow = garden?gold:"#fff9ed"
    const roof = L.roof
    const x = -43
    if (!landmark) {
    box(x,4,0,128,125,84,garden?"#e26830":"#edaf5d")
    for (const z of [-44,44]) {
      box(x,15,z,121,109,4,cream)
      for (const offset of [-60,-30,0,30,60]) {
        box(x+offset,5,z,6,121,8,frame)
      }
      for (const h of [12,65,119]) box(x,h,z,135,7,9,frame)
      for (const offset of [-45,-15,15,45]) {
        box(x+offset,24,z,20,34,10,"#29505b")
        box(x+offset,28,z,14,26,11,"#ffb537")
        box(x+offset,28,z,2,26,13,wood)
        box(x+offset,42,z,16,2,13,wood)
      }
    }
    if (garden) {
      for (let floor=0;floor<3;floor++) {
        const y=105+floor*43,r=94-17*floor
        if (floor) box(x,y-30,0,r*1.22,35,76,frame)
        for (let i=-2;i<=2;i++) {
          box(x+i*16,y-25,40,11,22,5,"#592624")
          box(x+i*16,y-22,44,7,16,2,gold)
        }
        for (let i=0;i<4;i++) {
          lathe(x,y+i*6,0,r-i*12,7,r-i*12-12,i===0?gold:roof,8,.81)
        }
        for (const sign of [-1,1]) {
          lathe(x+sign*(r-6),y,0,9,16,1,roof,6)
          orb(x+sign*(r-6),y+16,0,3,gold)
        }
      }
    } else {
      face("#e19340",[-111,124,45],[25,124,45],[x,211,45])
      face("#d68139",[25,124,-45],[-111,124,-45],[x,211,-45])
      for (const s of [-1,1]) {
        for (let k=0;k<8;k++) {
          const a = x+s*10*k,b=a+s*11
          const h=212-k*11
          const p=[[a,h,56],[b,h-12,56],[b,h-12,-56],[a,h,-56]]
          face(k%2?roof:"#d54a25",...s>0?p:p.reverse())
          box(b,h-13,0,4,5,114,k%3===0?snow:"#8c311f")
          bar(a,h,57,b,h-12,10,wood)
          bar(a,h+4,58,b,h-8,4,snow)
        }
      }
      box(x,210,0,9,6,117,snow)
    }
    }
    if (kind("stack")!==0) {
      if (landmark) box(-105,5,9,13,126,14,wood)
      box(-105,129,9,20,58,18,"#a64425")
      box(-105,183,9,26,9,25,cream)
      box(-105,191,9,19,2,16,ink)
      if (kind("stack")===14) {
        for (let h=150;h<182;h+=10) box(-105,h,9,21,5,20,cream)
      }
    }
    disk(x,151,66,26,wood)
    disk(x,151,67,23,kind("dial")===15?gold:ink)
    disk(x,151,68,19,cream)
    for (let i=0;i<12;i++) {
      const a = i*Math.PI/6
      disk(x+16*Math.cos(a),151+16*Math.sin(a),69,1.5,ink,6)
    }
    bar(x,151,70,x+(kind("dial")===1?-13:13),158,4,ink)
    bar(x,151,71,x,164,3,ink)
    disk(x,151,72,3,gold)
    const shift = kind("awning")===17?23:0
    for (let i=-4;i<=4;i++) {
      const a=x+shift+i*11
      const color=i%2?cream:kind("awning")===3?"#078d89":"#ce3421"
      face(color,[a-5.5,81,83],[a+5.5,81,83],[a+5.5,106,49],[a-5.5,106,49])
      box(a,74,83,11,8,3,color)
      disk(a,74,85,5.5,color,10)
      if (kind("awning")===30) disk(a,81,86,4,gold,10)
    }
    lathe(x,207,4,3,39,2,wood)
    const direction=kind("vane")===5?-1:1
    box(x,234,4,49,4,4,wood)
    const head = x+direction*17
    const arrow=[[head,221,8],[head+direction*20,236,8],[head,251,8]]
    face("#ad3415",...(direction>0?arrow:arrow.reverse()))
    box(x-direction*17,228,4,11,16,5,gold)
    orb(x,248,4,kind("vane")===19?12:5,gold)
  }
}
