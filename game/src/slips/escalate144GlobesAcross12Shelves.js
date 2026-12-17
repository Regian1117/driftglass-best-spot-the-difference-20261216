export function escalate144GlobesAcross12Shelves(g) {
  const shelves = [
    ["Alpine Clock-Mill","#bd3824","#1d7063","#82c6dc","#f9faf1"],
    ["Blossom Pagoda","#196f67","#ce3825","#ffbba9","#a8bd75"],
    ["Coastal Lighthouse","#c73924","#197875","#65cbe2","#f9d791"],
    ["Windmill Meadow","#285d83","#6b953d","#a2daf0","#c5dc70"],
    ["Coral Lagoon","#eb5962","#088487","#69dfdb","#f9dd98"],
    ["Botanical Dome","#308e80","#28703e","#afe6bc","#87bb54"],
    ["Desert Oasis","#df7531","#528236","#ffc77b","#ffc66a"],
    ["Lantern Canal","#98304a","#0a736b","#ff9672","#f6bb80"],
    ["Observatory Tower","#3d4481","#387883","#bea9e5","#e4e0eb"],
    ["Skyship Dock","#bd5423","#476594","#88cffa","#fff4dd"],
    ["Autumn Vineyard","#944445","#c55428","#ffcb7f","#de983d"],
    ["Funicular Ridge","#c63132","#325966","#88bbd6","#fafffb"],
    ["Bamboo Temple","#157256","#87a33c","#ffe595","#badc74"],
    ["Treehouse Grove","#a75524","#287242","#acdf86","#92ba4d"],
    ["Clockwork Depot","#47787d","#924b2a","#efac6c","#cd955a"],
    ["Solstice Citadel","#644385","#285584","#ffbebd","#fbf5ec"]
  ]
  const titles = [
    "Dawn","Copper","Hearth","Frost",
    "Oriole","Bell","Amber","Finch",
    "Ivy","Pearl","Honey","Solstice"
  ]
  const numerals = [
    "I","II","III","IV","V","VI",
    "VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI"
  ]
  g.catalog = []
  const schedule=[
    12,14,14,14,
    16,16,16,16,16,
    18,20,20
  ]
  const thresholds=[12,14,16,18,20]
  for (let shelf=0;shelf<shelves.length;shelf++) {
    const [name,roof,leaf,sky,ground] = shelves[shelf]
    for (let position=0;position<12;position++) {
      const count=schedule[position]
      const tier=thresholds.indexOf(count)
      const number = g.catalog.length+1
      g.catalog.push({
        number,
        shelf,
        roman:numerals[shelf],
        name,
        title:titles[position],
        roof,
        leaf,
        sky,
        ground,
        position,
        tier,
        count,
        duration:120-tier*15,
        garden:[1,7,12].includes(shelf),
        seed:number*7919
      })
    }
  }
  g.tiers = thresholds.map(count=>{
    const editions=g.catalog.filter(level=>level.count===count)
    return {
      count,
      editions:editions.length,
      slips:editions.length*count
    }
  })
  g.shelves = shelves
  for (const [index,world] of shelves.entries()) {
    const editions=g.catalog.filter(level=>level.shelf===index)
    const subtotal=editions.reduce((sum,level)=>sum+level.count,0)
    if (subtotal!==192) throw Error("Incomplete editions for "+world[0])
  }
  g.editions=schedule.length
  g.worlds=g.shelves.map(([name],index)=>({
    name,
    first:index*g.editions+1,
    last:(index+1)*g.editions
  }))
}
