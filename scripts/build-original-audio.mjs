/** Original score written before user selected unrelated music.
 * All instruments below are synthesized from elementary oscillators; no sample downloads.
 * Rebuild only the three open-source example audio deliverables. ffmpeg required.
 */
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const dir=dirname(fileURLToPath(import.meta.url)), media=resolve(dir,'../media');
const rate=44100, N=rate*48, start=rate*12, guard=rate*2, fade=rate*.5|0;
const events=JSON.parse(readFileSync(resolve(dir,'score-events.json'),'utf8')).filter(e=>e.t<48);
let audio=new Float32Array(N*2);
const TAU=2*Math.PI;
for(const n of events){
 const s=Math.round(n.t*rate), len=Math.min(N-s,Math.round((n.dur+(n.inst===1?.62:.92))*rate));
 const hz=440*Math.pow(2,(n.n-69)/12), amp=(n.v/127)*(n.inst===0?.16:n.inst===1?.067:.075);
 const pan=n.inst===0?-.09:n.inst===1?.14:.35;
 for(let i=0;i<len;i++){
   const t=i/rate,p=TAU*hz*t;let x,env;
   if(n.inst===1){env=Math.min(1,t/.22)*Math.exp(-Math.max(0,t-n.dur)/.19);x=(Math.sin(p)+.18*Math.sin(p*2+.019*Math.sin(TAU*4.2*t))+.09*Math.sin(p*3)+.24*Math.sin(p*1.0016))*.68;}
   else if(n.inst===2){env=Math.min(1,t/.012)*Math.exp(-t*3.1)*Math.exp(-Math.max(0,t-n.dur)*3.4);x=Math.sin(p)+.27*Math.sin(p*2.001)+.09*Math.sin(p*3.006);}
   else{env=Math.min(1,t/.014)*(.34*Math.exp(-t*.58)+.66*Math.exp(-t*3.9))*Math.exp(-Math.max(0,t-n.dur)*3.8);x=Math.sin(p)+.31*Math.sin(p*2.001)*Math.exp(-t*1.2)+.12*Math.sin(p*3.004)*Math.exp(-t*2.1);}
   x*=amp*env;const at=(s+i)*2;
   audio[at]+=x*Math.sqrt((1-pan)/2);audio[at+1]+=x*Math.sqrt((1+pan)/2);
 }
}
// restrained room reflection from the synthesized signals, not a sampled impulse response.
for(let i=0;i<N;i++){for(let c=0;c<2;c++){
 const at=i*2+c,a=Math.round(rate*.071),b=Math.round(rate*.127),d=Math.round(rate*.233);
 if(i>=a)audio[at]+=.12*audio[(i-a)*2+1-c];
 if(i>=b)audio[at]+=.08*audio[(i-b)*2+c];
 if(i>=d)audio[at]+=.045*audio[(i-d)*2+1-c];
 const ramp=Math.min(1,i/(rate*.065));
 audio[at]*=ramp;
}}
function peak(a){let p=0;for(const v of a)p=Math.max(p,Math.abs(v));return p;}
const gain=.40/peak(audio);for(let i=0;i<audio.length;i++)audio[i]*=gain;
// Seam: end of clip crossfades with music immediately preceding the designed loop start.
// Guard on mobile contains exact continuation of the same originally authored score.
function seam(a){for(let i=0;i<fade;i++){const k=i/(fade-1),w=.5-.5*Math.cos(Math.PI*k);for(let c=0;c<2;c++){let at=(N-fade+i)*2+c; a[at]=a[at]*(1-w)+a[(start-fade+i)*2+c]*w;}}}
seam(audio);
function pcm(name){const r=spawnSync('ffmpeg',['-v','error','-i',resolve(media,name),'-ar',String(rate),'-ac','2','-f','f32le','-'],{maxBuffer:32*1024*1024});if(r.status!==0)throw Error(r.stderr.toString());return new Float32Array(r.stdout.buffer,r.stdout.byteOffset,r.stdout.length/4)}
function write(name,a,encoder){const r=spawnSync('ffmpeg',['-v','error','-y','-f','f32le','-ar',String(rate),'-ac','2','-i','-',...encoder,resolve(media,name)],{input:Buffer.from(a.buffer,a.byteOffset,a.byteLength),maxBuffer:32*1024*1024});if(r.status!==0)throw Error(r.stderr.toString());}
const intro=pcm('intro-sfx-v2.mp3'),garden=pcm('garden-sfx.mp3'),mix=new Float32Array((N+guard)*2), introFrames=intro.length/2, gardenFrames=garden.length/2;
for(let i=0;i<N;i++)for(let c=0;c<2;c++){let a=i<introFrames?.70*intro[i*2+c]:.65*garden[((i-introFrames+Math.floor(rate*3.85))%gardenFrames)*2+c]*Math.min(1,(i-introFrames)/(.45*rate));mix[i*2+c]=.90*audio[i*2+c]+a;}
seam(mix);mix.set(mix.subarray(start*2,(start+guard)*2),N*2);
const mixGain=Math.min(1,.65/peak(mix));if(mixGain<1)for(let i=0;i<mix.length;i++)mix[i]*=mixGain;
write('music-original-v1.mp3',audio,['-c:a','libmp3lame','-q:a','2']);
write('mobile-mix-original.mp3',mix,['-c:a','libmp3lame','-q:a','2']);
write('mobile-mix-original.m4a',mix,['-c:a','aac','-b:a','160k','-movflags','+faststart']);
console.log(JSON.stringify({notes:events.length,musicSeconds:48,mobileSeconds:50,loopStart:12,loopEnd:48,musicPeak:peak(audio),mobilePeak:peak(mix)},null,2));
