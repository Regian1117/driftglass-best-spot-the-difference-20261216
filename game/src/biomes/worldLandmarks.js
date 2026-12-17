export function sculptWorldLandmarks(g) {
  g.landmark=kit=>{
    const {level,lathe,box,bar,orb,disk,wood,gold,cream,ink}=kit
    const {roof,leaf,shelf}=level
    const tower=(x,y,r,h,top,color)=>lathe(x,y,-4,r,h,top,color,16)
    const peak=(x,y,r,h)=>tower(x,y,r,h,0,roof)
    const column=(x,h,color)=>tower(x,4,14,h,12,color)
    const wheel=(x,y,r,n,color)=>{
      disk(x,y,53,r,color)
      disk(x,y,54,r*.78,ink)
      for (let i=0;i<n;i++) {
        const a=i*Math.PI*2/n
        bar(x,y,55,x+r*Math.sin(a),y+r*Math.cos(a),6,color)
      }
      disk(x,y,56,r*.23,gold)
    }
    const silhouettes={
      2(){
        for (let i=0;i<5;i++) tower(-43,4+i*34,55-i*5,34,50-i*5,i%2?roof:cream)
        tower(-43,174,48,9,48,ink)
        tower(-43,183,26,35,26,gold)
        for (let x=-63;x<=-23;x+=20) box(x,183,24,4,38,4,ink)
        peak(-43,218,44,21)
      },
      3(){
        tower(-43,4,62,144,38,cream)
        peak(-43,148,60,55)
        for (let i=0;i<4;i++) {
          const a=i*Math.PI/2+.53
          const x=Math.cos(a),y=Math.sin(a)
          bar(-43,151,60,-43+x*111,151+y*111,7,wood)
          bar(-43+x*37,151+y*37,61,-43+x*108,151+y*108,21,roof)
          for (let j=45;j<109;j+=13) {
            bar(-43+x*j-y*10,151+y*j+x*10,62,-43+x*j+y*10,151+y*j-x*10,3,cream)
          }
        }
      },
      4(){
        for (let i=0;i<7;i++) {
          const x=i*27-118,h=112+74*Math.sin(i*.83)
          tower(x,4,20,h,7,i%2?roof:"#fb9969")
          for (let j=0;j<3;j++) orb(x+j*10-7,h+j*12,3,13+j*3,roof)
        }
        orb(21,164,-10,37,cream)
      },
      5(){
        tower(-32,4,105,42,105,wood)
        for (let i=0;i<6;i++) {
          const r=107*Math.cos(i*Math.PI/12)
          const next=107*Math.cos((i+1)*Math.PI/12)
          lathe(-32,46+i*25,0,r,23,next,"#6dbeb0",20,.51)
          lathe(-32,69+i*25,0,next,2,next,gold,20,.51)
        }
        for (let i=-3;i<=3;i++) bar(-32,195,58,-32+i*33,46,58,3,leaf)
      },
      6(){
        box(-42,4,0,112,118,86,"#ffbd62")
        orb(-42,130,0,56,"#168e86")
        for (const x of [-119,40]) {
          column(x,173,cream)
          tower(x,153,24,9,24,roof)
          orb(x,183,-4,19,roof)
          peak(x,192,12,34)
        }
      },
      7(){
        for (let i=0;i<3;i++) {
          const x=-102+i*67,h=i===1?155:98
          box(x,4,0,59,h,74,i%2?roof:"#ea6d32")
          peak(x,h,52,42)
          for (let j=0;j<3;j++) orb(x-21+j*21,h-17,47,10,gold)
        }
      },
      8(){
        tower(-43,4,63,133,51,roof)
        tower(-43,135,74,12,74,gold)
        orb(-43,154,0,66,"#497a98")
        bar(-31,166,57,69,224,57,27,ink)
        disk(68,224,58,19,gold)
        disk(68,224,59,13,"#609ecd")
      },
      9(){
        for (const x of [-107,35]) column(x,135,wood)
        box(-35,73,0,165,26,61,wood)
        for (let i=-5;i<=5;i++) {
          orb(-30+i*19,164,0,59-i*i*1.5,i%2?roof:cream,.77)
        }
        box(91,142,0,23,59,8,roof)
      },
      10(){
        for (const x of [-106,-39,28]) {
          tower(x,4,36,98,34,cream)
          peak(x,102,41,37)
          for (let i=0;i<6;i++) orb(x+i*7-16,124+i%2*13,27,15,leaf)
          for (let i=0;i<5;i++) orb(x+i*4-9,109-i%3*8,46,7,"#70234b")
        }
      },
      11(){
        tower(-79,4,96,195,2,"#6c8794")
        tower(-79,140,31,59,1,cream)
        for (const y of [0,9]) bar(-132,206+y,52,119,89+y,52,3,ink)
        box(13,72,31,78,62,45,roof)
        box(13,95,55,67,29,3,"#9fede7")
        box(13,93,58,4,32,3,wood)
      },
      12(){
        for (let i=-5;i<=5;i++) column(-34+i*19,133+Math.cos(i)*36,leaf)
        for (let i=0;i<2;i++) {
          tower(-35,119+i*49,121-i*28,11,77-i*18,gold)
          tower(-35,130+i*49,97-i*25,32,23,roof)
        }
      },
      13(){
        tower(-36,4,51,148,25,wood)
        for (let i=0;i<8;i++) orb(-36+77*Math.cos(i),152+30*Math.sin(i),-21,44,leaf)
        box(-28,92,21,92,54,60,roof)
        box(-28,89,20,157,9,69,wood)
        for (let i=0;i<8;i++) box(14,10+i*11,63,29,4,5,cream)
      },
      14(){
        box(-35,4,0,176,94,91,roof)
        for (const x of [-93,26]) {
          tower(x,87,22,104,14,wood)
          tower(x,191,22,14,23,gold)
        }
        wheel(-51,128,61,11,gold)
        wheel(31,99,33,8,roof)
      },
      15(){
        for (let i=-2;i<=2;i++) {
          const x=-36+i*42,h=201-42*Math.abs(i)
          tower(x,4,25,h,24,cream)
          tower(x,h,32,11,32,gold)
          peak(x,h+11,33,47)
        }
      }
    }
    silhouettes[shelf]()
    g.mill(kit)
  }
}
