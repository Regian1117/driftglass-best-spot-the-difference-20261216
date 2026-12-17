export function startDriftglass() {
  const g={keys:new Set(),hits:[],t:0,frozen:false}
  bothGlobesTurnTogether(g)
  escalate144GlobesAcross12Shelves(g)
  prove1728CarvedSlipsFindable(g)
  deduceForgerFromCarveHabits(g)
  g.registry=buildWorldSculptureRegistry()
  const kindIds=g.kinds.map((_,i)=>i)
  const worlds=g.worlds.map((world,shelf)=>({
    note:g.registry[shelf].clue,
    globes:g.catalog.slice(world.first-1,world.last).map(level=>({
      expectedCount:level.count,
      slips:level.items.map(item=>({anchor:item.at,kind:item.kind})),
      witnesses:g.forger.guild.map(([id],i)=>({
        id,cleared:level.items.some(item=>item.witness===i),trueForger:i===level.culprit
      }))
    }))
  }))
  const project=(anchor,degrees)=>{
    g.turn.home(degrees)
    const [x,y]=g.turn.project(anchor)
    return {x,y:y-273}
  }
  g.audit=auditAll192GlobesAnd3072Slips({worlds,project,kindIds})
  if (!g.audit.ok) throw Error(g.audit.errors.join("\n"))
  g.turn.home()
  if (typeof document==="undefined") return g
  const canvas=document.querySelector("canvas")
  g.canvas=canvas
  g.c=canvas.getContext("2d",{alpha:false})
  slipsHideRoundTheBack(g)
  snowDriftBuriesUnmarkedSlips(g)
  shakeGlobesClearsSnow(g)
  pinRingPopsInBothGlobes(g)
  hintLampNarrowsWithoutPointing(g)
  g.optics=calibrateBrassLoupeOptics({})
  syncedBrassLoupeMagnifiesBoth(g)
  synthesizeMusicBoxAndGlassChimes(g)
  raiseTheClockMill(g)
  plantTheTeaGarden(g)
  sculptWorldLandmarks(g)
  renderSnowGlobeScene(g)
  runSnowGlobeHunt(g)
  setTheCollectorsTable(g)
  carveMiniatureDioramaWorld(g,THREE)
  renderCollectorShelfAndCodex(g)
  renderParchmentAuditCard(g)
  attachCrossSideRiddleCatalog(g)
  buildForgerAlibiDossiers(g)
  trackHintWarmthAndSightlines(g)
  g.vault=worlds.flatMap(world=>world.globes)
  const challenge=curateDailyGlobeChallenge(g)
  const daily=new URLSearchParams(location.search).has("daily")
  if (!daily) g.daily=null
  g.progress=persistCollectorArchiveProgress({kindIds})
  g.recordRound=()=>{
    const timeMs=Math.round((g.level.duration-g.time)*1000)
    const result={globeId:g.level.number,score:g.score,timeMs,
      kinds:g.pins.map(item=>item.kind),rank:g.misses?"A":"S"}
    g.progress=persistCollectorArchiveProgress({kindIds,result})
    if (daily && challenge.index===g.level.number-1) challenge.finish(timeMs)
  }
  g.beginRound=()=>{
    g.slips=g.level.items.map(item=>({
      item,longitude:item.back?180:0,get pinned(){return g.pins.includes(item)}
    }))
    g.roundId=(g.roundId||0)+1
    g.tier=g.level.tier+1
    g.biome=g.level.garden?"petals":"snow"
    g.seed=g.level.seed
    g.storm=null
    g.aimVisible=false
    g.compass.reset()
    g.clicks.clear()
    g.event=null
    calibrateMissPenaltyAndGrace(g)
  }
  g.weather=dt=>{
    g.dt=dt
    g.missCount=g.misses
    g.shakeDown=g.shaking>0
    driveSnowAvalanchePressure(g)
    simulateShakeStormParticles(g)
  }
  g.project=({item})=>({x:item.x,y:item.y-273,radius:item.radius,visible:item.visible})
  resolveForgivingCarveClick(g)
  g.judge=(event)=>{
    g.event=event
    return calibrateMissPenaltyAndGrace(g)
  }
  g.accuse=name=>g.forger.accuse(g.forger.guild.findIndex(([id])=>name===id))
  g.onAim=aim=>{
    g.aimVisible=true
    g.cursor={x:aim.x,y:aim.y+273}
  }
  handleGlobeInput(g)
  bindKeyboardAimAndAccessibility(g)
  shotDirector(g)
  if (daily && !g.shot) g.start(challenge.index+1)
  g.paint()
  runFixedTimestepGlobeLoop(g)
  return g
}
import {runSnowGlobeHunt} from "./core/runSnowGlobeHunt.js"
import {carveMiniatureDioramaWorld} from "./art/carveMiniatureDioramaWorld.js"
import {synthesizeMusicBoxAndGlassChimes} from "./audio/synthesizeMusicBoxAndGlassChimes.js"
import "./audio/glassChimeFoleyBank.js"
import "./audio/musicBoxHarmonicScore.js"
import {setTheCollectorsTable} from "./art/collectorTable.js"
import {renderSnowGlobeScene} from "./scene/renderSnowGlobeScene.js"
import {bothGlobesTurnTogether} from "./stage/bothGlobesTurnTogether.js"
import {shakeGlobesClearsSnow} from "./stage/shakeGlobesClearsSnow.js"
import {snowDriftBuriesUnmarkedSlips} from "./stage/snowDriftBuriesUnmarkedSlips.js"
import {deduceForgerFromCarveHabits} from "./slips/deduceForgerFromCarveHabits.js"
import {prove1728CarvedSlipsFindable} from "./slips/prove1728CarvedSlipsFindable.js"
import {escalate144GlobesAcross12Shelves} from "./slips/escalate144GlobesAcross12Shelves.js"
import {pinRingPopsInBothGlobes} from "./feel/pinRingPopsInBothGlobes.js"
import {slipsHideRoundTheBack} from "./stage/slipsHideRoundTheBack.js"
import {hintLampNarrowsWithoutPointing} from "./feel/hintLampNarrowsWithoutPointing.js"
import {syncedBrassLoupeMagnifiesBoth} from "./feel/syncedBrassLoupeMagnifiesBoth.js"
import {buildWorldSculptureRegistry} from "./worlds/worldSculptureRegistry.js"
import {auditAll192GlobesAnd3072Slips} from "./steward/verifyAll192Globes.js"
import {runFixedTimestepGlobeLoop} from "./feel/fixedTimestepGlobeLoop.js"
import {resolveForgivingCarveClick} from "./feel/precisionClickForgiveness.js"
import {calibrateBrassLoupeOptics} from "./feel/loupeOpticsAndRefraction.js"
import {trackHintWarmthAndSightlines} from "./feel/hintWarmthCompass.js"
import {calibrateMissPenaltyAndGrace} from "./feel/missPenaltyAndGraceCurve.js"
import {bindKeyboardAimAndAccessibility} from "./feel/keyboardAimAndAccessibility.js"
import {attachCrossSideRiddleCatalog} from "./slips/crossSideRiddleCatalog.js"
import {buildForgerAlibiDossiers} from "./slips/forgerAlibiDossiers.js"
import {curateDailyGlobeChallenge} from "./slips/dailyGlobeChallengeMode.js"
import {persistCollectorArchiveProgress} from "./slips/collectorProgressPersistence.js"
import {driveSnowAvalanchePressure} from "./stage/snowAvalanchePressureEngine.js"
import {simulateShakeStormParticles} from "./stage/shakeStormParticlePhysics.js"
import {renderCollectorShelfAndCodex} from "./screens/renderCollectorShelfAndCodex.js"
import {renderParchmentAuditCard} from "./screens/renderParchmentAuditCard.js"
import {handleGlobeInput} from "./core/handleGlobeInput.js"
import {shotDirector} from "./dev/shotDirector.js"
import {raiseTheClockMill} from "./biomes/alpineClockMill.js"
import {plantTheTeaGarden} from "./biomes/teaGarden.js"
import {sculptWorldLandmarks} from "./biomes/worldLandmarks.js"
import * as THREE from "three"

startDriftglass()
