export function synthesizeMusicBoxAndGlassChimes(g) {
  const bank=craftGlassChimeFoleyBank()
  const score=composeMusicBoxHarmonicScore()
  const effects={pin:bank.snap,tap:bank.tap,miss:bank.stamp,win:bank.fanfare,
    snow:bank.shake,hint:bank.ratchet}
  let audio
  let noise
  let seed = 731
  const variation=()=>{
    seed = seed*16807%2147483647
    return seed/2147483647
  }
  const unlock=()=>{
    if (!window.AudioContext) return
    if (!audio) {
      audio = new AudioContext()
      Promise.all([bank.start(audio),score.start(audio)]).catch(()=>score.stop())
      noise = audio.createBuffer(1,audio.sampleRate,audio.sampleRate)
      const data = noise.getChannelData(0)
      for (let i=0;i<data.length;i++) data[i] = 2*variation()-1
    }
    if (audio.state==="suspended") audio.resume().catch(()=>{})
  }
  const envelope=(start,duration,volume)=>{
    const node = audio.createGain()
    const v = node.gain
    v.setValueAtTime(.0001,start)
    v.linearRampToValueAtTime(volume,start+.008)
    v.exponentialRampToValueAtTime(volume*.32,start+.055)
    v.setValueAtTime(volume*.28,start+duration*.55)
    v.exponentialRampToValueAtTime(.0001,start+duration)
    node.connect(audio.destination)
    return node
  }
  const bell=(hz,delay,length,gain)=>{
    const t = audio.currentTime+delay
    const note = audio.createOscillator()
    note.type = "sine"
    note.frequency.value = hz*(.993+.014*variation())
    note.connect(envelope(t,length,gain))
    note.start(t)
    note.stop(t+length)
  }
  const rustle=long=>{
    const now = audio.currentTime
    const duration = long?.64:.15
    const source = audio.createBufferSource()
    source.buffer = noise
    const filter = audio.createBiquadFilter()
    filter.type = "bandpass"
    filter.frequency.setValueAtTime(long?4400:820,now)
    filter.frequency.exponentialRampToValueAtTime(250,now+duration)
    source.connect(filter).connect(envelope(now,duration,.24))
    source.start(now)
    source.stop(now+duration)
  }
  g.unlock = unlock
  g.sound = name=>{
    if (!audio) return
    score.setStreak(g.streak)
    effects[name]?.()
    if (name==="snow" || name==="miss") rustle(name==="snow")
    const scale=[440,494,554,659,740,880,988,1108]
    const rank=Math.max(0,g.streak-1)
    const pitch=scale[Math.min(rank,scale.length-1)]
    const root = name==="pin" ? pitch : 523
    if (name==="win" && g.unmasked) {
      bell(392,0,.65,.055)
      bell(784,.18,.72,.04)
    }
    const sequence = {
      pin:[1,1.5,2],hint:[1,1.25],snow:[2,1.5],
      miss:[.5,.375],win:[1,1.25,1.5,2,3],tap:[.75]
    }[name]
    sequence.forEach((ratio,i)=>{
      bell(root*ratio,i*.075,.48,.075)
      bell(root*ratio*2.01,i*.075,.24,.018)
    })
  }
}
import {craftGlassChimeFoleyBank} from "./glassChimeFoleyBank.js"
import {composeMusicBoxHarmonicScore} from "./musicBoxHarmonicScore.js"
