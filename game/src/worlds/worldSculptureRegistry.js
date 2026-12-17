export function buildWorldSculptureRegistry() {
  const builders = [
    sculptAlpineClockMillWorld, sculptBlossomPagodaWorld, sculptCoastalLighthouseWorld,
    sculptWindmillMeadowWorld, sculptCoralLagoonWorld, sculptBotanicalDomeWorld,
    sculptDesertOasisWorld, sculptLanternCanalWorld, sculptObservatoryTowerWorld,
    sculptSkyshipDockWorld, sculptAutumnVineyardWorld, sculptFunicularRidgeWorld,
    sculptBambooTempleWorld, sculptTreehouseGroveWorld, sculptClockworkDepotWorld,
    sculptAuroraGlacierWorld
  ]
  const keys = 'stack dial lamp awning post vane fox tree baker banner pot gate spire sign flue parcel urn pendant gable cask'.split(' ')
  const themes = [
  ["#a5382d #73422c #fff2d7 #62aecc #e9a733","The millrace passes under the wheel. Turn 180° to trace the flour delivery.","split logs|cuckoo clock|forge lamp|chalet blind|bridge bollard|rooster|red fox|ridge pine|baker|mill pennant|edelweiss tub|race arch|bell finial|forge plaque|oven chimney|flour bundle|yeast crock|chime|snow peak|rye barrel"],
  ["#b83022 #692b25 #ffe4b6 #5fa898 #efaa37","Follow the koi upstream. A half turn reveals where the tea water is drawn.","tea cakes|temple gong|koi light|tea blind|torii foot|swallow|shrine fox|bonsai|tea master|silk standard|lotus bowl|garden gate|pagoda needle|tea tablet|kiln vent|tea packet|tea urn|paper lantern|tile crest|matcha keg"],
  ["#b73737 #5c4939 #fff3d5 #348cb0 #ffbd43","The crane swings over the pier. Turn 180° to see what the keeper unloaded.","rope coils|port clock|tidal beacon|canvas hood|mooring post|weathercock|cliff fox|shore pine|keeper|signal flag|kelp pot|sea arch|beacon rod|harbor board|stove pipe|cargo crate|oil jar|buoy|cottage ridge|salt barrel"],
  ["#784633 #924f29 #ffe3a2 #579fab #dd493c","Wind drives the millstones. Turn halfway to find the grain on the loading porch.","grain sacks|sail hub|porch light|café canopy|sluice pin|wind arrow|sheepdog|poplar|miller|mill flag|tulip planter|sluice arch|cap pin|flour sign|bakery vent|oat sack|milk jug|cowbell|loft peak|butter churn"],
  ["#db6542 #945733 #ffedbd #1abdbb #ff926e","The dive jetty leads down to the reef. Turn halfway to see the pearl harvest.","shell crates|tide dial|reef light|pearl shade|bamboo cleat|frigatebird|sea otter|coconut palm|diver|reef flag|coral bowl|reef arch|lookout tip|dive board|air shaft|pearl box|shell jar|glass float|shell ridge|water butt"],
  ["#357260 #254c46 #f6dfae #67b9a6 #e37995","The thermometer guides the gardener. Turn 180° to inspect the shaded orchids.","seed trays|thermometer|garden lamp|sun blind|iron newel|iron crest|terrier|fan palm|botanist|garden standard|fern pot|basin arch|dome finial|plant label|steam vent|seed packet|fern urn|orchid basket|glass crest|rain barrel"],
  ["#26669d #a65c35 #ffda95 #27adbd #db5830","The wind towers cool the market. Turn halfway to find the spices stored below.","silk rolls|astrolabe|oil lamp|bazaar shade|camel post|falcon|fennec|date palm|merchant|caravan flag|saffron pot|spice gate|cupola tip|market tablet|wind catcher|silk bale|spice jar|censer|sandstone crown|date barrel"],
  ["#92302a #592e29 #ffdaa0 #468f92 #ff6929","The flower boat supplies the tea shop. Turn 180° to check the landing.","tea tins|moon clock|festival light|silk shade|lion plinth|swift|crane|willow|gondolier|shop silk|peony pot|granite arch|ridge spike|lacquer sign|tea vent|flower box|tea vessel|gold lantern|tile peak|tea barrel"],
  ["#414c8e #523d63 #ffe6b1 #548ec0 #c6abff","Turn 180° to follow the telescope to the star chart.","star tower|sidereal dial|moon lamp|sky blind|orbit post|comet|night fox|star pine|astronomer|lunar flag|lens bowl|moon gate|telescope|chart|scope vent|star atlas|ink jar|planet|sky crest|mirror case"],
  ["#be512a #6e3930 #f9ebcc #5aa5bb #fab941","Turn 180° to trace the mooring lines to the cargo.","gas valve|altimeter|dock light|sail|mast|propeller|deck fox|dock pine|pilot|windsock|fuel pot|gangway|aerial|manifest|gas vent|mailbag|oil tin|anchor|bow|ballast"],
  ["#993c4f #78412b #ffc689 #50968c #ef7b30","Turn 180° from the grape press to the cellar.","wine press|harvest dial|vine lamp|vine shade|stake|vine crest|field fox|pear tree|vintner|grape flag|vine pot|cellar arch|press screw|vintage|cellar vent|grape box|pitcher|grape bunch|trellis|wine cask"],
  ["#cb4147 #513b33 #f2fcff #8cb6dd #fac639","Turn 180° to find the downhill cable terminal.","station|rail clock|signal|lift shade|cable post|pulley|snow fox|fir|conductor|ski flag|coal pot|tunnel|pylon|route|funnel|luggage|thermos|cable car|summit|sand bin"],
  ["#23836a #785832 #ffeeb4 #60aca1 #dc5929","Turn 180° to follow the bamboo path to the shrine.","incense|sun dial|reed lamp|mat|bamboo post|stork|temple fox|bamboo|abbot|scroll|lotus tub|shrine gate|spire|prayer|brazier|rice bag|vase|wind bell|temple roof|rice bin"],
  ["#a75025 #563519 #ffd1a1 #69b499 #99c546","Turn 180° to see where the rope ladder ends.","hollow oak|acorn dial|firefly lamp|leaf shade|branch|owl|wood fox|sapling|ranger|leaf flag|fern tub|rope bridge|perch|trail|nest vent|seed box|sap jar|swing|canopy|water keg"],
  ["#427579 #69351f #ffe7bf #65b3ae #dc8738","Turn 180° to follow the gears to the depot door.","boiler|escapement|brass lamp|tin hood|rivet|cog|brass fox|iron pine|smith|rail flag|grease pot|rail arch|whistle|timetable|steam pipe|parts box|oiler|pendulum|shed roof|fuel tank"],
  ["#35507b #65424a #f4fafc #c0e6eb #cf5652","Turn 180° to trace the aurora above the ice arch.","ice tower|polar clock|ice lamp|snow hood|ice post|north star|arctic fox|frost pine|explorer|polar flag|snow pot|ice arch|icicle|map|ice vent|supply pack|flask|crystal|ice ridge|ice chest"]
]
  const changes = {
  Missing: 'has vanished', Reversed: 'points the other way', Resized: 'has grown',
  Repainted: 'has a new coat of paint', Turned: 'sits at an angle', Extra: 'has a new side knob',
  Swapped: 'wears the trim color', Raised: 'sits higher', Shortened: 'is squat',
  Flipped: 'is upside down', Striped: 'wears twin stripes', Gilded: 'shines like gold',
  Extinguished: 'has gone dark', Shifted: 'has slid sideways', Doubled: 'has a twin',
  Crowned: 'gained a crown', Sealed: 'has a cover', Unwrapped: 'lost its ribbon',
  Cracked: 'has a split', Lowered: 'sits lower', Oxidized: 'has turned green',
  Banded: 'has a wide belt', Notched: 'has a dark nick', Jeweled: 'has a ruby',
  Tilted: 'leans sideways', Frosted: 'has a cap of frost', Patterned: 'has polka dots',
  Hollowed: 'has an open center', Mirrored: 'faces left', Enlarged: 'has grown',
  Darkened: 'has gone dark', Decorated: 'wears a rosette'
}
  return Object.fromEntries(builders.map((builder,shelf)=>{
    const [colors,clue,labels]=themes[shelf]
    const [roof,timber,trim,water,accent]=colors.split(' ')
    const nouns=labels.split('|')
    const notes=Object.fromEntries(keys.map((key,i)=>[
      key,Object.fromEntries(Object.entries(changes).map(([verb,detail])=>
        [verb,'The '+nouns[i]+' '+detail+'.']))
    ]))
    return [shelf,{builder,swatches:{roof,timber,trim,water,accent},clue,notes}]
  }))
}
export const worldForLevel = (() => {
  let cache
  return level=>{
    cache ??= buildWorldSculptureRegistry()
    return Object.hasOwn(cache,level?.shelf)?cache[level.shelf]:cache[0]
  }
})()
export const getWorldBuilder = level => worldForLevel(level).builder
export const worldSlipNote = (level, key, verb) => worldForLevel(level).notes[key]?.[verb] ?? 'Check the ' + key + '.'
export const workshop = kit => {
  const { gold, ink, level, kind } = kit
  const { leaf, sky, ground } = level
  const { water, accent, timber, trim, roof: tile } = worldForLevel(level).swatches
  const roof = level.roof ?? tile, wood = kit.wood ?? timber, cream = kit.cream ?? trim
  const B = (x,y,z,w,h,d,c,r=0) => kit.box(x,y,z,w,h,d,c,r)
  const O = (x,y,z,w,h,d,c) => kit.orb(x,y,z,w/2,h/2,d/2,c)
  const L = (x,y,u,v,z,t,c) => B((x+u)/2,(y+v)/2,z,Math.hypot(u-x,v-y),t,t,c,Math.atan2(v-y,u-x))
  const each = (n, draw) => Array.from({length:n}, (_,i) => draw(i,i*2*Math.PI/n))
  const sides = draw => [-1,1].forEach(draw)
  const anchors = {}
  const mark = (key,x,y,z,s,color,draw) => {
    anchors[key] = { at: [x,y,z], reverse: z < 0 }
    const verb = kind(key)
    const is = (...options) => options.includes(verb)
    if (is('Missing')) return
    const paint = is('Gilded') ? gold : is('Oxidized') ? '#359784' : is('Swapped') ? cream
      : is('Repainted') ? '#ac49ce' : is('Darkened','Extinguished') ? ink : color
    const size = s * (is('Resized','Enlarged') ? 1.38 : is('Doubled') ? .72 : 1)
    const dx = is('Reversed','Mirrored') ? -1 : 1
    const dy = is('Flipped') ? -1 : is('Shortened') ? .56 : 1
    const angle = is('Tilted') ? .54 : is('Turned') ? -.86 : 0
    const cos = Math.cos(angle), sin = Math.sin(angle)
    const front = Math.sign(z) || 1
    each(is('Doubled') ? 2 : 1, i => {
      const X = x + s*(is('Shifted') ? .64 : is('Doubled') ? i-.5 : 0)
      const Y = y + s*(is('Raised') ? .55 : is('Lowered') ? -.48 : 0)
      const shape = primitive => (a,b,w,h,c=paint,f=0,d=.56,r=0) => {
        primitive(X+size*(dx*a*cos-dy*b*sin),Y+size*(dx*a*sin+dy*b*cos),z+front*f*size,
          size*w,size*h*Math.abs(dy),size*d,c,angle+r*dx*Math.sign(dy))
      }
      const b = shape(B), o = shape(O)
      draw(b,o,paint)
      if (!is('Unwrapped')) b(0,-.25,.91,.12,gold,.41,.06)
      o(.31,.21,.19,.19,is('Extinguished') ? ink : cream,.35,.1)
      if (is('Reversed','Mirrored')) b(-.54,0,.24,.55,paint,.26,.14)
      if (is('Gilded')) sides(j => b(j*.43,0,.12,1.05,gold,.44,.08))
      if (is('Swapped')) b(0,.16,1,.16,roof,.45,.08)
      if (is('Extinguished','Darkened')) o(0,0,.77,.77,ink,.48,.09)
      if (is('Extra')) o(.58,0,.43,.43,gold)
      if (is('Striped')) sides(j => b(j*.2,0,.13,.85,ink,.4,.06))
      if (is('Crowned')) each(3,j => b((j-1)*.26,.56,.19,j===1?.49:.32,gold))
      if (is('Sealed')) b(0,0,1,.86,wood,.44,.1)
      if (is('Cracked')) sides(j => b(.03*j,.19*j,.09,.51,ink,.45,.05,.48*j))
      if (is('Banded')) b(0,0,1,.26,ink,.42,.08)
      if (is('Notched')) b(.27,.36,.26,.29,ink,.41,.07,.74)
      if (is('Jeweled','Decorated')) o(0,0,.46,.46,'#dc1747',.45,.28)
      if (is('Frosted')) O(X,Y+.45*size,z,1.25*size,.35*size,.85*size,'#e4fbff')
      if (is('Patterned')) each(6,(_,a) => o(.29*Math.cos(a),.29*Math.sin(a),.16,.16,ink,.45,.07))
      if (is('Hollowed')) {
        o(0,0,.74,.74,gold,.45,.09)
        o(0,0,.58,.58,ink,.51,.08)
      }
    })
  }
  const vessel = (b,o) => {
    o(0,-.04,.91,.95)
    b(0,.39,.74,.13)
    o(0,.46,.6,.12,ink,.03)
  }
  const animal = (b,o,c) => {
    o(0,-.24,.81,.6)
    o(.07,.15,.83,.7)
    sides(j => {
      b(.07+j*.26,.48,.21,.38,c,0,.24,-j*.26)
      o(.07+j*.17,.21,.1,.12,ink,.33,.08)
    })
    o(.07,.04,.39,.23,cream,.32,.2)
    o(.07,.07,.14,.1,ink,.44,.08)
    o(-.46,-.11,.29,.66,c,-.1,.2)
  }
  const artisan = (b,o) => {
    b(0,-.16,.61,.69)
    sides(j => {
      b(j*.37,-.12,.16,.49,wood,0,.22,j*.35)
      b(j*.18,-.56,.21,.2,ink)
    })
    o(0,.34,.63,.61,'#dc9968')
    sides(j => o(j*.12,.35,.07,.08,ink,.29,.06))
    b(0,.61,.8,.09,cream)
    o(0,.68,.55,.29,cream)
    b(.45,.04,.09,.73,gold,.21,.09)
  }
  return { anchors,B,O,L,each,sides,mark,vessel,artisan,animal,wood,gold,cream,ink,roof,leaf,sky,ground,water,accent }
}
import { sculptAlpineClockMillWorld } from './alpineClockMillWorld.js'
import { sculptBlossomPagodaWorld } from './blossomPagodaWorld.js'
import { sculptCoastalLighthouseWorld } from './coastalLighthouseWorld.js'
import { sculptWindmillMeadowWorld } from './windmillMeadowWorld.js'
import { sculptCoralLagoonWorld } from './coralLagoonWorld.js'
import { sculptBotanicalDomeWorld } from './botanicalDomeWorld.js'
import { sculptDesertOasisWorld } from './desertOasisWorld.js'
import { sculptLanternCanalWorld } from './lanternCanalWorld.js'
import { sculptObservatoryTowerWorld } from './observatoryTowerWorld.js'
import { sculptSkyshipDockWorld } from './skyshipDockWorld.js'
import { sculptAutumnVineyardWorld } from './autumnVineyardWorld.js'
import { sculptFunicularRidgeWorld } from './funicularRidgeWorld.js'
import { sculptBambooTempleWorld } from './bambooTempleWorld.js'
import { sculptTreehouseGroveWorld } from './treehouseGroveWorld.js'
import { sculptClockworkDepotWorld } from './clockworkDepotWorld.js'
import { sculptAuroraGlacierWorld } from './auroraGlacierWorld.js'
