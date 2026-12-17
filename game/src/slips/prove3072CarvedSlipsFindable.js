export function prove3072CarvedSlipsFindable(g) {
  // The second facade uses its own right-handed local coordinates.
  const anchors = [
    ["stack",-105,180,9,23],
    ["dial",-43,151,69,24],
    ["lamp",131,96,73,24],
    ["awning",-43,91,73,37],
    ["post",78,41,140,21],
    ["vane",-43,238,4,24],
    ["fox",-123,32,103,30],
    ["tree",139,148,-4,27],
    ["baker",-39,54,145,26],
    ["banner",47,156,80,26],
    ["pot",-120,39,90,26],
    ["gate",52,51,134,28],
    ["spire",-100,161,12,23],
    ["sign",121,90,65,24],
    ["flue",-43,146,91,23],
    ["parcel",-23,41,111,22],
    ["urn",122,26,107,21],
    ["pendant",-76,80,25,20],
    ["steeple",125,177,38,22],
    ["pane",5,103,100,20]
  ]
  const kinds = [
    ["Missing","The chimney vanished"],
    ["Reversed","The clock hands flipped"],
    ["Resized","The lamp grew taller"],
    ["Repainted","Teal awning"],
    ["Missing","Bridge post gone"],
    ["Turned","Vane faces west"],
    ["Turned","The fox turned around"],
    ["Extra","Tall evergreen appeared"],
    ["Swapped","The baker wears a red cap"],
    ["Missing","Golden bell gone"],
    ["Swapped","A jar replaced the barrel"],
    ["Raised","The gate rail rose"],
    ["Shortened","The finial shrank"],
    ["Flipped","The trail sign reversed"],
    ["Striped","The chimney gained stripes"],
    ["Gilded","A gold clock rim appeared"],
    ["Extinguished","The lamp went out"],
    ["Shifted","The canopy slid right"],
    ["Doubled","A second post appeared"],
    ["Crowned","The vane gained a crown"],
    ["Sealed","Back flue capped"],
    ["Unwrapped","Parcel ribbon gone"],
    ["Cracked","Urn split open"],
    ["Lowered","Pendant dropped"],
    ["Oxidized","Bell turned green"],
    ["Banded","Barrel gained hoops"],
    ["Notched","Gate rail notched"],
    ["Jeweled","Spire gained ruby"],
    ["Tilted","Steeple leans east"],
    ["Frosted","Glass turned white"],
    ["Patterned","Canopy gained dots"],
    ["Hollowed","Trunk carved out"]
  ]
  const families=[
    "Mill|Mill|Street|Market|Bridge|Roof|Bakery|Alpine|Baker",
    "Incense|Tea-house|Koi|Silk|Torii|Crane|Tea|Bonsai|Tea master",
    "Beacon|Tide|Pier|Sail|Wharf|Gull|Harbor|Cliff|Keeper",
    "Granary|Mill|Field|Flour|Brook|Wheat|Meadow|Hill|Miller",
    "Reef|Tide|Shell|Pearl|Coral|Ray|Lagoon|Island|Diver",
    "Boiler|Fern|Orchid|Leaf|Pond|Palm|Garden|Grove|Gardener",
    "Kiln|Dune|Tent|Bazaar|Well|Sun|Desert|Oasis|Trader",
    "Barge|Lock|Quay|Brocade|Canal|Heron|Dock|Bank|Boatman",
    "Dome|Star|Lunar|Solar|Orbit|Moon|Comet|Peak|Scholar",
    "Engine|Flight|Mast|Canvas|Gangway|Wind|Cloud|Sky|Pilot",
    "Cellar|Harvest|Vine|Grape|Terrace|Leaf|Vineyard|Orchard|Vintner",
    "Lodge|Cable|Trail|Ski|Ridge|Summit|Snow|Slope|Guide",
    "Shrine|Temple|Gate|Reed|Bamboo|Lotus|Monk|Sacred|Abbot",
    "Hearth|Oak|Branch|Moss|Rope|Owl|Forest|Grove|Ranger",
    "Furnace|Depot|Signal|Brass|Track|Cog|Steam|Rail|Smith",
    "Tower|Solstice|Wall|Royal|Castle|Crown|Court|Winter|Guard"
  ]
  const blossom=[
    "Incense stack gone","Tea-house hands flipped","Koi lantern raised",
    "Silk canopy turned teal","Bridge post gone","Crane vane reversed",
    "Tea fox turned","Bonsai grove doubled","Tea master’s red cap",
    "Pagoda bell gone","Tea jar replaces cask","Torii rail raised",
    "Temple spire shortened","Tea sign reversed","Incense flue sealed","Silk tie removed"
  ]
  const phrases=["stack gone","hands flipped","lamp raised","awning teal","post gone",
    "vane reversed","fox turned","fir added","cap red","bell gone","jar swapped",
    "rail raised","spire cut","sign flipped"]
  const describe=(level,i,kind,note)=>{
    if (!level.shelf) return note
    if (level.shelf===1 && blossom[i] && (kind===i || i>=14)) return blossom[i]
    const words=families[level.shelf].split("|")
    if (kind===i && i<14) return words[i%9]+" "+phrases[i]
    return words[i%9]+" · "+note
  }
  const place=level=>{
    const items = []
    for (let i=0;i<anchors.length;i++) {
      if (i>=level.count) break
      const [key,x,y,z,radius] = anchors[i]
      const back = i>=9
      const alternate=level.position>0 && level.number!==21 && (level.number+i)%3===0
      const kind = i>=18 ? i+10 : alternate && i===3 && level.position>=6 ? 30 :
        alternate && i===7 ? 31 : i>=14 ? i+6 : alternate && i<6 ? i+14 :
        alternate && i>=9 && i<=12 ? i+15 : i
      const [verb,note] = kinds[kind]
      const direction = back?-1:1
      const at = [direction*x,y,direction*z]
      items.push({key,at,radius,back,kind,verb,note:describe(level,i,kind,note)})
    }
    return items
  }
  let total = 0
  const distinct = new Set()
  for (const level of g.catalog) {
    level.items = place(level)
    for (const item of level.items) {
      g.turn.home(item.back ? 180 : 0)
      const [x,y] = g.turn.project(item.at)
      if (Math.hypot(x,y-282)>212) throw Error("Outside dome: "+item.key)
      distinct.add(item.kind)
      total++
    }
  }
  g.turn.home()
  g.kinds = kinds
  g.total = total
  if (total!==3072 || distinct.size!==32) throw Error("Incomplete archive")
}
