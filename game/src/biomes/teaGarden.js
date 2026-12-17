export function plantTheTeaGarden(g) {
  g.actors = kit=>{
    const {level:L,box,orb,lathe,disk,bar,wood,gold,cream,ink,kind} = kit
    const red = L.garden?"#d9371d":"#a55929"
    const tree=(x,z,h)=>{
      lathe(x,3,z,10,h*.72,6,wood,8)
      if (L.garden) {
        for (let i=0;i<19;i++) {
          const a = i*2.41,r = 13+i%5*7
          const y=h-18+Math.sin(i*7)*17
          orb(x+r*Math.cos(a),y,z+Math.sin(a)*r,17+i%8,
            ["#fb8392","#ffa5af","#ffd1ca","#df536f"][i%4])
        }
        for (let i=-1;i<=1;i++) {
          box(x+i*24,h-64,z+19,2,37,2,wood)
          orb(x+i*24,h-64,z+19,7,"#ea3825")
        }
      } else {
        for (let j=0;j<4;j++) {
          const r=h*(.285-j*.041)
          const y=15+j*h*.19
          lathe(x,y,z,r,h*.37,1,L.leaf,11)
          lathe(x,y+h*.082,z,r*.82,h*.305,0,L.ground,11)
        }
      }
    }
    tree(-149,-8,L.shelf<2?122:72)
    tree(85,-55,L.shelf<2?155:78)
    tree(143,-8,68)
    lathe(145,5,27,13,130,10,wood,10)
    lathe(145,135,27,15,8,15,gold,10)
    if (kind("tree")===31) disk(145,125,42,11,ink)
    if (kind("tree")===7) {
      for (let i=0;i<4;i++) {
        lathe(139,35+i*33,-4,44-i*6,67,0,i%2?"#07574a":"#093f34",12)
      }
    }
    tree(-127,-92,90+L.position*3)
    const lamp = kind("lamp")===2?114:87
    lathe(131,4,73,11,14,7,wood)
    lathe(131,16,73,4,lamp-16,3,ink)
    lathe(131,lamp-4,73,10,20,13,kind("lamp")===16?ink:"#ffbc29",6)
    lathe(131,lamp+16,73,17,13,2,wood,6)
    orb(131,lamp+29,73,4,gold)
    for (let i=-6;i<=6;i++) {
      const x=45+i*11,h=25-i*i*.52
      box(x,h,119,10.8,5,46,i%2?red:"#d2773e")
      for (const z of [98,140]) {
        box(x,h+24,z,12,5,6,red)
        if (i%3===0 && !(i===3 && z===140 && kind("post")===4)) {
          box(x,h,z,6,34,7,red)
          orb(x,h+35,z,4,gold)
        }
      }
    }
    if (kind("post")===18) box(63,22,140,6,39,7,red)
    const turn=kind("fox")===6?-1:1
    const orange="#ee601b"
    orb(-124,20,91,17,orange)
    orb(-124-turn*19,17,95,10,orange)
    orb(-124-turn*25,23,98,7,cream)
    const fx = -124+turn*9
    orb(fx,37,100,15,orange)
    for (const s of [-1,1]) {
      lathe(fx+s*9,43,99,7,14,0,orange,5)
      disk(fx+s*6,39,115,2.5,ink)
      disk(fx+s*6-1,40,116,.8,cream)
    }
    orb(fx+turn*4,32,113,7,cream)
    orb(fx+turn*6,34,119,3,ink)
    const torch=fx+turn*22
    bar(fx,22,121,torch,35,3,wood)
    lathe(torch,22,121,8,17,8,"#ffbe16",6)
    lathe(torch,39,121,10,6,1,ink,6)
    lathe(torch,20,121,9,3,9,ink,6)
    lathe(-39,6,145,15,30,10,"#176879")
    box(-39,9,156,16,22,4,cream)
    orb(-39,44,145,14,"#f3aa6a")
    const cap=kind("baker")===8?"#df201a":"#ffffff"
    for (let i=-1;i<=1;i++) {
      orb(-39+i*11,61-Math.abs(i)*4,145,12,cap)
    }
    for (const s of [-1,1]) {
      disk(-39+s*5,46,159,2.1,ink)
      orb(-39+s*13,28,152,6,"#f9bc7f")
      bar(-39,39,160,-39+s*4,41,2,ink)
    }
    orb(-22,34,156,8,gold)
    if (L.garden) {
      for (const x of [14,83]) {
        orb(x,13,72,10,cream)
        box(x+6,14,72,4,21,4,cream)
        orb(x+6,34,72,5,cream)
        box(x+13,33,72,10,2,3,gold)
        disk(x+7,35,78,1.5,ink)
      }
    } else {
      disk(39,52,55,44,wood)
      disk(39,52,56,38,"#d99850")
      disk(39,52,57,33,"#65331f")
      for (let i=0;i<10;i++) {
        const a=i*Math.PI/5
        bar(39,52,58,39+42*Math.cos(a),52+42*Math.sin(a),5,"#d69346")
      }
      disk(39,52,59,9,gold)
    }
  }
  g.reverse = kit=>{
    const {level:L,box,orb,lathe,disk,bar,face,wood,gold,cream,ink,kind} = kit
    const red = L.garden?"#d93b22":wood
    for (const x of [-149,-126,-103,-80,-57,-34]) {
      lathe(x,4,49,4,38,4,"#a08838",7)
    }
    box(-89,29,50,136,5,6,"#b68143")
    for (const x of [-120,-79]) {
      const jar=x===-120 && kind("pot")===10
      lathe(x,4,90,16,23,22,jar?"#169798":wood)
      lathe(x,27,90,22,18,jar?9:19,jar?"#1c888e":"#b76228")
      lathe(x,44,90,jar?11:20,4,jar?11:20,gold)
      lathe(x,17,90,21,4,21,jar?cream:ink)
      if (x===-120 && kind("pot")===25) lathe(x,32,90,23,6,23,gold)
    }
    for (let i=-5;i<=5;i++) {
      const h=28-i*i*.85
      box(50+i*13,h,120,13,6,38,red)
      if (kind("gate")!==26 || Math.abs(i)>1) box(50+i*13,h+(kind("gate")===11?49:23),137,14,6,6,red)
      if (i%2===0) box(50+i*13,h,137,5,32,6,red)
    }
    for (const x of [-133,-66]) box(x,7,0,7,99,8,red)
    lathe(-100,98,0,65,11,42,red,8)
    lathe(-100,109,0,49,31,6,L.roof,8)
    lathe(-100,140,0,7,kind("spire")===12?9:40,1,gold)
    for (const x of [-124,-76]) {
      orb(x,82,14,11,"#ff6140")
      box(x,89,14,3,12,3,gold)
    }
    if (kind("spire")===27) orb(-100,167,0,12,"#dc251d")
    disk(47,156,69,29,"#123d42")
    box(47,181,79,56,5,7,wood)
    if (kind("banner")!==9) {
      const metal=kind("banner")===24?"#42bb75":"#ffc21e"
      orb(47,139,81,5,gold)
      lathe(47,142,81,20,7,15,metal)
      lathe(47,149,81,15,21,10,metal)
      orb(47,169,81,10,metal)
      box(42,150,96,4,15,2,cream)
    }
    lathe(-43,5,91,13,138,13,wood)
    lathe(-43,143,91,17,9,17,cream)
    lathe(-43,152,91,13,1,13,ink)
    if (kind("flue")===20) lathe(-43,153,91,20,16,1,red)
    box(-23,6,111,32,37,29,"#c44b24")
    if (kind("parcel")!==21) {
      box(-23,6,111,7,38,31,gold)
      box(-23,24,111,33,6,31,gold)
    }
    orb(122,24,107,18,"#187785")
    lathe(122,36,107,9,6,11,cream)
    if (kind("urn")===22) {
      bar(116,36,126,126,26,4,ink)
      bar(126,26,126,118,15,4,ink)
    }
    const pendant=kind("pendant")===23?54:82
    box(-76,pendant,26,2,107-pendant,3,wood)
    orb(-76,pendant,26,12,gold)
    if (L.count>=20) {
      lathe(125,5,38,11,151,11,wood)
      const lean=kind("steeple")===28?24:0
      face(red,[106,156,50],[144,156,50],[125+lean,202,50])
      orb(125+lean,202,50,6,gold)
      box(5,4,100,6,102,6,wood)
      box(5,85,100,34,36,5,gold)
      box(5,88,104,28,30,5,kind("pane")===29?"#ffffff":"#116881")
    }
    box(121,4,65,7,96,7,wood)
    box(121,81,65,41,18,8,red)
    const d=kind("sign")===13?-1:1
    bar(107,90,71,135,90,3,cream)
    const head=[[121+d*5,83,72],[121+d*18,90,72],[121+d*5,97,72]]
    face(cream,...(d>0?head:head.reverse()))
  }
}
