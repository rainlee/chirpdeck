// Chirpdeck 1.0.0 | https://chirpdeck.pages.dev/web-audio/
const rate=48000
const scores=[
 [[988,1319],.072,.29,0,1], [[455],0,.24,1,2], [[244],0,.31,1,1],
 [[523,659,784],.082,.34,0,2], [[1319,1976,2349,2637],.054,.46,0,3],
 [[465,308,535,210,173],.036,.063,-.18,4], [[1170,435],.013,.05,-.23,5],
 [[330,784],.052,.114,.12,5], [[740,988],.106,.39,.033,2],
 [[440,659,880,1109],.063,.34,0,3], [[277,220],.124,.153,-.08,4],
 [[392,494,587,784,988,1175,1568],.074,.41,.012,1]
]
const tau=Math.PI*2
function render(pad,pitch=0,length=100,tone=45){
 const [notes,spacing,tail,bend,voice]=scores[pad], speed=length/100
 const step=spacing*speed, dur=tail*speed, n=Math.ceil((step*(notes.length-1)+dur)*rate)
 const a=new Float32Array(n), bright=tone/100, tune=2**(pitch/12)
 let seed=(pad+7)*16831
 const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2147483648-1)
 notes.forEach((hz,k)=>{
   const start=Math.round(k*step*rate),f=hz*tune
   let phase=0
   for(let j=0;j<dur*rate && j+start<n;j++){
     const t=j/rate, x=t/dur
     const sweep=pad===1?(.61+1.75*(1-Math.exp(-6*x))):pad===2?(1+2.35*x):1+bend*x
     const freq=f*sweep*(1+.004*Math.sin(37*t))
     phase+=tau*freq/rate
     const env=Math.min(t/.0027,1)*Math.exp(-(voice===5?7:3.7)*x)*Math.min(1,(1-x)*10)
     let wave=Math.sin(phase)
     if(voice===1) wave+=bright*(.42*Math.sin(3*phase)+.16*Math.sin(5*phase))
     if(voice===2) wave+=.32*bright*Math.sin(2*phase+.6*Math.sin(phase))
     if(voice===3) wave+=.41*bright*Math.sin(2.011*phase)*Math.exp(-3*x)
     if(voice===4) wave=Math.tanh((1+bright*4)*wave)+bright*.16*noise()
     if(voice===5) wave+=noise()*Math.exp(-14*x)*(bright*2.8+.2)
     a[j+start]+=wave*env
   }
 })
 let peak=.001
 for(const s of a)peak=Math.max(peak,Math.abs(s))
 for(let j=0;j<a.length;j++)a[j]=.76*a[j]/peak
 return a
}
const cues = {"coin-soft": [0, -2, 80, 25], "coin-mid": [0, 0, 80, 25], "coin-high": [0, 2, 80, 25], "button-in": [6, -2, 84, 33], "button-out": [7, 0, 78, 29], "menu-open": [1, 2, 83, 45], "hop": [2, 1, 80, 25], "heal": [3, 0, 92, 28], "hint": [8, -1, 74, 19], "unlock": [9, -2, 80, 34], "invalid": [10, -1, 78, 26], "stage-clear": [11, 0, 95, 45]};
// Shared playback controls for the twelve free sounds. No network requests.
export const sounds = Object.freeze(Object.keys(cues));

export function createPlayer({ volume = 0.32, voices = 4, context } = {}) {
  if (!Number.isInteger(voices) || voices < 1 || voices > 12)
    throw new RangeError('voices must be an integer from 1 to 12');
  const checkLevel = value => {
    if (!Number.isFinite(value) || value < 0 || value > 1)
      throw new RangeError('volume must be between 0 and 1');
    return value;
  };
  let level = checkLevel(volume), ctx, master, closed = false;
  const active = new Set(), cache = new Map();

  function unlock() {
    if (closed) throw new Error('This player has been closed');
    if (!ctx) {
      ctx = context || new AudioContext();
      master = ctx.createGain();
      master.gain.value = level;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'closed') throw new Error('Audio context is closed');
    if (ctx.state !== 'running') return ctx.resume();
    return Promise.resolve();
  }

  function stop() {
    for (const node of active) {
      node.stop();
      node.disconnect();
    }
    active.clear();
  }

  return {
    unlock,
    play(name) {
      if (!sounds.includes(name)) throw new RangeError('Unknown Chirpdeck sound');
      const ready = unlock();
      if (!cache.has(name)) {
        const data = render(...cues[name]);
        const buffer = ctx.createBuffer(1, data.length, rate);
        buffer.copyToChannel(data, 0);
        cache.set(name, buffer);
      }
      if (active.size >= voices) {
        const oldest = active.values().next().value;
        oldest.stop();
        oldest.disconnect();
        active.delete(oldest);
      }
      const source = ctx.createBufferSource();
      source.buffer = cache.get(name);
      source.connect(master);
      active.add(source);
      source.onended = () => { active.delete(source); source.disconnect(); };
      source.start();
      return ready;
    },
    setVolume(value) {
      level = checkLevel(value);
      if (master) master.gain.value = level;
    },
    stop,
    async close() {
      if (closed) return;
      closed = true;
      stop();
      cache.clear();
      if (master) master.disconnect();
      if (ctx && !context && ctx.state !== 'closed') await ctx.close();
    }
  };
}
