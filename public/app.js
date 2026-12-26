'use strict';
/* Generated video-only secondary climax. This module is not mounted in the live page
   until an approved green-screen video and calibrated alpha encodes are supplied.
   No synthetic particle fallbacks. The A main seal remains a separate code animation. */
function createSignatureVideoOverlay({blessing, recipient, sources, defer=false, peakAt=2.670, burstOrigin=null, keyLow=.075, keyHigh=.225, onError=()=>{}}){
 const host=blessing.querySelector('#petals-behind'); if(!host)return null;
 const shell=document.createElement('div'); shell.className='generated-bloom-overlay';shell.setAttribute('aria-hidden','true');host.append(shell);
 const video=document.createElement('video');video.muted=true;video.defaultMuted=true;video.playsInline=true;video.setAttribute('playsinline','');video.setAttribute('muted','');video.preload='auto';video.loop=false;video.disablePictureInPicture=true;video.controls=false;video.className='generated-bloom-video';shell.append(video);
 let mode='',source='',triedModes=new Set(),currentGeneration=0,startAt=0,playing=false,frameHandle=0,prepared=false,gl=null,cn=null,shaderProgram=null,texture=null,vertexBuffer=null;
 const setStatus=(k,v)=>shell.dataset[k]=String(v), isIOS=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 function nativeCandidate(){if(sources.green&&(navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||'')))return ['chroma-gpu',sources.green];if(sources.webmAlpha&&video.canPlayType('video/webm; codecs="vp9"'))return ['vp9-alpha',sources.webmAlpha];if(sources.green)return ['chroma-gpu',sources.green];return ['hevc-alpha',sources.hevcAlpha]}
 function rawImageHasTransparentCorner(){try{const c=document.createElement('canvas');c.width=12;c.height=20;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(video,0,0,12,20);const pixels=q.getImageData(0,0,12,20).data;const corners=[3,47,12*19*4+3,12*20*4-1];return corners.some(i=>pixels[i]<40)}catch{return null}}
 function compile(g,type,src){const sh=g.createShader(type);g.shaderSource(sh,src);g.compileShader(sh);if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error('compositor shader unavailable');return sh}
 function setupChroma(){cn=document.createElement('canvas');cn.className='generated-bloom-canvas';shell.append(cn);gl=cn.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false});if(!gl)throw Error('GPU key unavailable');
  const vs=compile(gl,gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 uv;void main(){gl_Position=vec4(p,0.,1.);uv=.5*(p+1.);}');
  const fs=compile(gl,gl.FRAGMENT_SHADER,`precision mediump float;varying vec2 uv;uniform sampler2D img;vec2 chroma(vec3 c){return vec2(dot(c,vec3(-.168736,-.331264,.5)),dot(c,vec3(.5,-.418688,-.081312)));}void main(){vec3 c=texture2D(img,uv).rgb;float d=distance(chroma(c),chroma(vec3(0.,1.,0.)));float a=smoothstep(${Number(keyLow).toFixed(5)},${Number(keyHigh).toFixed(5)},d);float excess=max(0.,c.g-max(c.r,c.b));a*=1.-smoothstep(.04,.32,excess);c.g-=excess*.98;float dd=max(0.,c.g-(.70*c.r+.30*c.b+2./255.));float hue=1.-smoothstep(4./255.,18./255.,c.r-c.g);float sat=smoothstep(3./255.,17./255.,c.g-c.b);float edgeLumaWeight=smoothstep(85./255.,140./255.,(c.r+c.g+c.b)/3.);float corr=min(dd*1.35*hue*sat*edgeLumaWeight,35./255.);corr=min(corr,max(0.,(c.g-(.45*c.r+.55*c.b)+.6/255.)/1.04));corr=min(corr,max(0.,(c.g-c.b+.5/255.)/.95));c=clamp(c+vec3(.85,-.30,.65)*corr,0.,1.);float edge=max(1.-smoothstep(.64,.98,a),1.-smoothstep(.23,.50,d));float lum=dot(c,vec3(.299,.587,.114));c=mix(c,vec3(lum*1.025,lum,lum*.955),edge*.58);gl_FragColor=vec4(c,a);}`);
  shaderProgram=gl.createProgram();gl.attachShader(shaderProgram,vs);gl.attachShader(shaderProgram,fs);gl.linkProgram(shaderProgram);if(!gl.getProgramParameter(shaderProgram,gl.LINK_STATUS))throw Error('GPU key program unavailable');gl.useProgram(shaderProgram);
  vertexBuffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vertexBuffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const location=gl.getAttribLocation(shaderProgram,'p');gl.enableVertexAttribArray(location);gl.vertexAttribPointer(location,2,gl.FLOAT,false,0,0);
  texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.uniform1i(gl.getUniformLocation(shaderProgram,'img'),0);video.classList.add('chroma-source');}
 function paint(){if(!gl||video.readyState<2)return;const w=video.videoWidth,h=video.videoHeight;if(!w||!h)return;if(cn.width!==w||cn.height!==h){cn.width=w;cn.height=h;gl.viewport(0,0,w,h)}gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,video);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 function choose(m,u){mode=m;source=u;triedModes.add(m);prepared=false;setStatus('mode',mode);setStatus('ready',false);if(!u)return false;
  if(mode==='chroma-gpu'&&!gl)setupChroma();else if(mode!=='chroma-gpu'){video.classList.remove('chroma-source');if(cn){cn.remove();cn=null;gl=null}}video.src=u;video.load();return true}
 function fallback(){for(const [m,u] of [['chroma-gpu',sources.green],['hevc-alpha',sources.hevcAlpha]]){if(!u||triedModes.has(m))continue;try{if(choose(m,u))return true}catch{}}
  setStatus('error','overlay-unavailable');onError('当前设备不支持花瓣透明视频合成');return false
 }
 function onLoaded(){if(prepared)return;if(mode!=='chroma-gpu'&&rawImageHasTransparentCorner()===false){fallback();return}prepared=true;setStatus('ready',true);if(mode==='chroma-gpu')paint()}
 video.addEventListener('loadeddata',onLoaded);video.addEventListener('error',()=>{if(!playing)fallback();else{stop();onError('生成花瓣视频播放失败')}});
 function stop(){currentGeneration++;playing=false;video.pause();video.playbackRate=1;shell.classList.remove('active');if(frameHandle){if(video.cancelVideoFrameCallback)video.cancelVideoFrameCallback(frameHandle);else cancelAnimationFrame(frameHandle);frameHandle=0}try{if(video.currentTime>.035)video.currentTime=0}catch{}setStatus('playing',false)}
 function begin(){stop();if(document.hidden)return;
  if(!prepared||video.readyState<2){setStatus('error','not-ready');onError('花瓣效果尚未载入，完整花信仍可阅读');return}
  const epoch=currentGeneration,start=performance.now();startAt=start;playing=true;setStatus('playing',true);const bbox=host.getBoundingClientRect(),anchor=blessing.querySelector('.signature-petal-anchor')?.getBoundingClientRect();
  if(burstOrigin&&anchor){const x=(anchor.left+anchor.width*.5-bbox.left)/bbox.width,y=(anchor.top+anchor.height*.5-bbox.top)/Math.min(bbox.height,innerHeight);shell.style.setProperty('--bloom-x',Math.max(-.12,Math.min(.12,x-burstOrigin.x))*100+'%');shell.style.setProperty('--bloom-y',Math.max(-.12,Math.min(.12,y-burstOrigin.y))*100+'%')}
  if(video.currentTime>.035)video.currentTime=0;video.play().then(()=>{if(epoch!==currentGeneration)return;const tick=(now,meta)=>{if(!playing||epoch!==currentGeneration)return;
   // Reveal only after a real decoded frame. Never jump the visible overlay to fake sync.
   if(mode==='chroma-gpu')paint();shell.classList.add('active');const elapsed=(performance.now()-startAt)/1000,media=meta?.mediaTime??video.currentTime;setStatus('mediaTime',media.toFixed(3));setStatus('driftMs',Math.round((media-elapsed)*1000));blessing.dispatchEvent(new CustomEvent('generatedbloomframe',{detail:{mediaTime:media,overlay:shell}}));
   if(elapsed<peakAt-.15){const err=elapsed-media;video.playbackRate=Math.max(.97,Math.min(1.03,1+err*.15))}else video.playbackRate=1;
   frameHandle=video.requestVideoFrameCallback?video.requestVideoFrameCallback(tick):requestAnimationFrame(tick);};frameHandle=video.requestVideoFrameCallback?video.requestVideoFrameCallback(tick):requestAnimationFrame(tick)}).catch(()=>{stop();setStatus('error','play-blocked');onError('花瓣视频未能播放')});
 }
 blessing.addEventListener('signaturesealstart',begin);blessing.addEventListener('signaturesealcontact',()=>{if(playing)setStatus('contactDeltaMs',Math.round((video.currentTime-peakAt)*1000))});blessing.addEventListener('signaturesealcancel',stop);video.addEventListener('ended',()=>{blessing.dispatchEvent(new Event('generatedbloomend'));stop()});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 function prepareSources(next){if(next)sources=next;try{triedModes.clear();const [m,u]=nativeCandidate();choose(m,u)}catch{fallback()}}
 if(!defer)prepareSources();
 return {stop,prepare:()=>prepared,prepareSources,element:shell};
}

/* Render only real keyed frames extracted from the generated bloom source.
   Responsive translation/scale maps the original final petal to the live button.
   No procedural petal shape, invented intermediate frame, or additional decoder. */
function createTrackedCTAPetal({blessing,recipient,spec,asset,defer=false}){
 const button=blessing.querySelector('#return-gift');if(!button||!spec||!asset)return null;
 const im=new Image();im.decoding='async';function prepare(){if(!im.src)im.src=asset;return im.decode?.().catch(()=>{})||Promise.resolve()}if(!defer)prepare();
 const root=document.createElement('span');root.className='tracked-cta-frame';root.setAttribute('aria-hidden','true');
 const tile=document.createElement('span');tile.className='tracked-cta-tile';root.append(tile);document.body.append(root);
 let started=false,bounds=null,last=-1,finished=false,settling=false,settleRAF=0,settleTimer=0;
 const sourceW=spec.sourceWidth,sourceH=spec.sourceHeight,columns=spec.columns,rows=spec.rows,cw=spec.cellWidth,ch=spec.cellHeight;
 const frames=spec.frames,fps=spec.fps,start=spec.startTime;
 function reset(){cancelAnimationFrame(settleRAF);clearTimeout(settleTimer);started=false;bounds=null;last=-1;finished=false;settling=false;root.hidden=true;root.classList.remove('resting')}
 reset();
 function project(p,rect){const sc=Math.max(rect.width/sourceW,rect.height/sourceH);return {x:rect.left+rect.width/2+(p.x-sourceW/2)*sc,y:rect.top+rect.height/2+(p.y-sourceH/2)*sc,scale:sc}}
 function setFrame(i,overlay,forceRest=false){
  if(!im.complete||!im.naturalWidth||button.disabled)return;
  const f=frames[i];if(!f)return;if(!started){const ov=overlay?.getBoundingClientRect();if(!ov||ov.width<200)return;const br=button.getBoundingClientRect();if(br.bottom<0||br.top>innerHeight)return;
   const final=frames.at(-1),pf=project(final.center,ov),endWidth=23,sourceWidth=Math.max(8,final.boxWidth||final.bbox?.width||endWidth/pf.scale);
   bounds={rect:ov,target:{x:br.right-8,y:br.top+2},shift:{x:br.right-8-pf.x,y:br.top+2-pf.y},endScale:endWidth/sourceWidth};started=true;}
  const q=i/(frames.length-1),smooth=q*q*(3-2*q),p=project(f.center,bounds.rect);
  const zoom=Math.exp(Math.log(p.scale)*(1-smooth)+Math.log(bounds.endScale)*smooth);
  const local=f.centerInTile||{x:f.center.x-(f.crop?.x||0),y:f.center.y-(f.crop?.y||0)};
  const x=p.x+bounds.shift.x,y=p.y+bounds.shift.y;
  renderTile(i,x,y,zoom);
  if(forceRest||i===frames.length-1)settleRealFrames();
 }
 function renderTile(i,x,y,zoom){
  const f=frames[i],local=f.centerInTile||{x:f.center.x-(f.crop?.x||0),y:f.center.y-(f.crop?.y||0)},col=i%columns,row=Math.floor(i/columns);
  Object.assign(root.style,{left:(x-local.x*zoom)+'px',top:(y-local.y*zoom)+'px',width:cw*zoom+'px',height:ch*zoom+'px',transformOrigin:(local.x*zoom)+'px '+(local.y*zoom)+'px'});
  Object.assign(tile.style,{backgroundImage:'url("'+asset+'")',backgroundSize:columns*cw*zoom+'px '+rows*ch*zoom+'px',backgroundPosition:(-col*cw*zoom)+'px '+(-row*ch*zoom)+'px'});
  root.hidden=false;root.dataset.frame=String(i);root.dataset.centerX=String(x);root.dataset.centerY=String(y);last=i;
 }
 function settleRealFrames(){
  if(settling||finished||!bounds)return;settling=true;
  const rest=Math.max(0,Math.min(frames.length-1,spec.restFrame??12)),from=frames.length-1,t0=performance.now(),duration=(from-rest)*1000/24;
  const finish=()=>{if(!settling||!bounds)return;settling=false;finished=true;clearTimeout(settleTimer);cancelAnimationFrame(settleRAF);const f=frames[rest];renderTile(rest,bounds.target.x,bounds.target.y,23/Math.max(8,f.boxWidth||23));root.dataset.restFrame=String(rest);root.classList.add('resting')};
  const tick=now=>{if(!settling||!bounds)return;const elapsed=Math.max(0,now-t0),i=Math.max(rest,Math.min(from,from-Math.floor(elapsed*24/1000))),f=frames[i],zoom=23/Math.max(8,f.boxWidth||23);renderTile(i,bounds.target.x,bounds.target.y,zoom);
   if(now-t0>=duration){finish();return}settleRAF=requestAnimationFrame(tick)};
  settleRAF=requestAnimationFrame(tick);settleTimer=setTimeout(finish,duration+120);
 }

 blessing.addEventListener('signaturesealstart',reset);
 blessing.addEventListener('generatedbloomframe',e=>{const t=e.detail.mediaTime;if(t<start||finished||settling)return;const i=Math.max(0,Math.min(frames.length-1,Math.floor((t-start)*fps+.5)));if(i===last)return;setFrame(i,e.detail.overlay)});
 blessing.addEventListener('generatedbloomend',()=>{if(started&&!finished)settleRealFrames()});blessing.addEventListener('signaturesealcancel',reset);window.addEventListener('resize',reset);window.addEventListener('pagehide',reset);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&!finished)reset()});
 return {reset,prepare,element:root};
}

/* A real successful new reply is the sole caller. Never reads or imagines the owner's private garden. */
function createReplyCeremony({recipient,blessing}){
 let current=null,epoch=0,noteRaf=0;
 function reset(){epoch++;cancelAnimationFrame(noteRaf);blessing.classList.remove('reply-ceremony-playing');if(current){current.animations.forEach(a=>a.cancel());current.layer.remove();current=null;blessing.dispatchEvent(new Event('replyceremonycancel'))}}
 const onInterrupt=()=>reset();window.addEventListener('resize',onInterrupt);window.addEventListener('pagehide',onInterrupt);
 function frame(x,y,s,rot,opacity,w,h){return{transform:`translate3d(${x-w/2}px,${y-h/2}px,0) rotate(${rot}deg) rotateY(${rot*1.9}deg) rotateX(${rot*.7}deg) scale(${s})`,opacity}}
 function curve(rows,total,w,h){
  // Continuous Hermite tangents: adjacent paths share their derivative. No repeated eases.
  const n=rows.length,k=rows[0].length-1,sl=[];
  for(let c=1;c<=k;c++){const d=rows.slice(1).map((r,i)=>(r[c]-rows[i][c])/(r[0]-rows[i][0]));const m=Array(n).fill(0);m[0]=0;m[n-1]=0;for(let i=1;i<n-1;i++){const a=d[i-1],b=d[i],h0=rows[i][0]-rows[i-1][0],h1=rows[i+1][0]-rows[i][0];if(a*b>0){const v1=2*h1+h0,v2=h1+2*h0;m[i]=(v1+v2)/(v1/a+v2/b)}}sl[c]=m}
  const N=Math.ceil(total/(1000/60)),out=[];let i=0;
  for(let j=0;j<=N;j++){let t=j/N*total;while(i<n-2&&t>rows[i+1][0])i++;let dt=rows[i+1][0]-rows[i][0],u=(t-rows[i][0])/dt,u2=u*u,u3=u2*u;
   const a=Array.from({length:k},(_,v)=>{let c=v+1;return (2*u3-3*u2+1)*rows[i][c]+(u3-2*u2+u)*dt*sl[c][i]+(-2*u3+3*u2)*rows[i+1][c]+(u3-u2)*dt*sl[c][i+1]});
   out.push({offset:j/N,...frame(a[0],a[1],Math.exp(a[2]),a[3],Math.min(1,Math.max(0,a[4])),w,h)});
  }return out;
 }
 async function play({flower,asset,fromRect,onNote}={}){
   reset();const my=epoch;if(document.hidden||!asset)return false;
   const rect=recipient.getBoundingClientRect(),l=Math.max(0,rect.left),r=Math.min(innerWidth,rect.right),t=Math.max(0,rect.top),b=Math.min(innerHeight,rect.bottom),W=r-l,H=b-t;
   if(W<280||H<390)return false;
   const im=new Image();im.src=asset;im.alt='';im.decoding='async';
   try{if(!im.complete)await Promise.race([im.decode(),new Promise((_,reject)=>setTimeout(()=>reject(Error('slow image')),650))])}catch{return false}
   if(my!==epoch||!im.naturalWidth)return false;
   const layer=document.createElement('div');layer.className='reply-ceremony-stage';layer.setAttribute('aria-hidden','true');layer.dataset.flower=flower;
   Object.assign(layer.style,{left:l+'px',top:t+'px',width:W+'px',height:H+'px'});
   const flowerW=Math.min(146,W*.38),flowerH=flowerW*im.naturalHeight/im.naturalWidth;
   im.className='reply-ceremony-flower';Object.assign(im.style,{width:flowerW+'px',height:flowerH+'px'});
   layer.append(im);document.body.append(layer);blessing.classList.add('reply-ceremony-playing','reply-ceremony-has-played');current={layer,animations:[]};
   const valid=fromRect&&fromRect.width>10&&fromRect.bottom>t+50&&fromRect.top<b-25;
   const sx=valid?Math.max(W*.14,Math.min(W*.86,fromRect.left+fromRect.width*.5-l)):W*.51;
   const sy=valid?Math.max(H*.36,Math.min(H*.92,fromRect.top+fromRect.height*.5-t)):H*.77;
   const startScale=valid?Math.max(.32,Math.min(.96,fromRect.width/flowerW)):.40;
   const tx=W*.57,ty=H*.825,heroX=W*.50,heroY=H*.585;
   const total=3050,land=2050;
   const rows=[
     [0,sx,sy,Math.log(startScale),-6,.16],
     [260,(sx+heroX)*.5,Math.min(sy,heroY+H*.06),Math.log(.73),-3,.96],
     [575,heroX,heroY,Math.log(1.0),2.2,1],
     [800,heroX+W*.028,heroY-H*.014,Math.log(.98),1.2,1],
     [1130,W*.66,H*.63,Math.log(.82),-7,1],
     [1500,W*.68,H*.71,Math.log(.59),-4,1],
     [1820,W*.60,H*.79,Math.log(.40),1,1],
     [2050,tx,ty,Math.log(.33),0,1],
     [2300,tx,ty,Math.log(.33),0,.99],
     [2650,tx,ty,Math.log(.33),0,.52],
     [3050,tx,ty,Math.log(.33),0,0]
   ];
   // Local light lands BEHIND the image; lit flowerbed is a scenic metaphor, not a peek at real owner data.
   const halo=document.createElement('span');halo.className='reply-ceremony-halo';Object.assign(halo.style,{left:tx+'px',top:(ty+flowerH*.10)+'px',width:W*.63+'px',height:W*.34+'px'});layer.prepend(halo);
   const glow=halo.animate([{transform:'translate(-50%,-50%) scale(.16)',opacity:0},{offset:.22,transform:'translate(-50%,-50%) scale(.82)',opacity:.94},{offset:.58,transform:'translate(-50%,-50%) scale(1.25)',opacity:.65},{transform:'translate(-50%,-50%) scale(1.55)',opacity:0}],{duration:1000,delay:land,fill:'both',easing:'cubic-bezier(.23,.72,.23,1)'});
   current.animations.push(glow);
   const offsets=[[-.20,-.01,0], [.16,.015,70],[-.32,.09,150],[.29,.07,210],[-.06,.13,280]];
   offsets.forEach(([dx,dy,delay],i)=>{const el=document.createElement('span');el.className='reply-ceremony-light';const x=tx+dx*W,y=ty+dy*H,s=W*(.25+((i*3)%5)*.020);Object.assign(el.style,{left:x+'px',top:y+'px',width:s+'px',height:s*.75+'px'});layer.prepend(el);const a=el.animate([{transform:'translate(-50%,-50%) scale(.55)',opacity:0},{offset:.29,transform:'translate(-50%,-50%) scale(1.1)',opacity:.82},{offset:.70,transform:'translate(-50%,-50%) scale(1.25)',opacity:.52},{transform:'translate(-50%,-50%) scale(1.34)',opacity:0}],{duration:800,delay:land+delay,fill:'both',easing:'ease-out'});current.animations.push(a)});
   blessing.dispatchEvent(new CustomEvent('replyceremonystart',{detail:{flower,duration:total,liftAt:120,flightAt:720,landAt:land,noteAt:2350}}));
   const flowerAnim=im.animate(curve(rows,total,flowerW,flowerH),{duration:total,fill:'both',easing:'linear'});current.animations.push(flowerAnim);let noteShown=false;const cue=()=>{if(my!==epoch)return;if(flowerAnim.currentTime>=2350){noteShown=true;blessing.classList.remove('reply-ceremony-playing');onNote?.();blessing.dispatchEvent(new Event('replyceremonynote'));return}noteRaf=requestAnimationFrame(cue)};noteRaf=requestAnimationFrame(cue);
   try{await flowerAnim.finished}catch{}if(my!==epoch)return false;
   blessing.classList.remove('reply-ceremony-playing');if(!noteShown)onNote?.();cancelAnimationFrame(noteRaf);current?.layer.remove();current=null;blessing.dispatchEvent(new Event('replyceremonycomplete'));return true;
 }
 return{play,reset,cancel:reset};
}

/* C1 continuous depth + pose. Sample a monotone cubic Hermite piecewise interpolant;
   linear interpolation between 120Hz samples avoids separate easing at each control point. */
function createSignatureSeal({blessing,signature,recipient,asset='/assets/signature-petal.webp'}){
 let active=null,generation=0,ctaTimer=0,sealCueRaf=0,burstAnimations=[];const src=new Image();src.src=asset;src.decoding='async';
 const anchor=document.createElement('span');anchor.className='signature-petal-anchor';anchor.setAttribute('aria-hidden','true');
 const ink=new Image();ink.src=asset;ink.alt='';anchor.append(ink);signature.append(anchor);blessing.classList.add('signature-seal-enabled','signature-seal-v19','signature-video-bloom');blessing.dataset.signatureVersion='A-generated-bloom-v1';
 const ensureAnchor=()=>{if(!anchor.isConnected)signature.append(anchor)};
 const cancel=()=>{generation++;clearTimeout(ctaTimer);cancelAnimationFrame(sealCueRaf);if(active){active.cancel();active=null;blessing.dispatchEvent(new Event('signaturesealcancel'))}
   for(const a of burstAnimations)a.cancel();burstAnimations=[];document.querySelectorAll('.signature-breeze-petal,.signature-burst-petal').forEach(x=>x.remove());blessing.classList.remove('signature-seal-flight','signature-seal-landed','signature-cta-incoming','signature-breeze');document.querySelectorAll('.signature-petal-flight').forEach(x=>x.remove())};
 // PCHIP derivatives: monotone segments, no intermediate overshoot, same tangent on either side.
 function curve(rows,dt,total,render){
   const n=rows.length,m=rows[0].length-1,der=[];
   for(let k=1;k<=m;k++){
      const d=rows.slice(1).map((r,i)=>(r[k]-rows[i][k])/(r[0]-rows[i][0]));
      const slope=Array(n).fill(0);
      slope[0]=d[0];slope[n-1]=0;
      for(let i=1;i<n-1;i++){let a=d[i-1],b=d[i],h0=rows[i][0]-rows[i-1][0],h1=rows[i+1][0]-rows[i][0];if(a*b>0){let w1=2*h1+h0,w2=h1+2*h0;slope[i]=(w1+w2)/(w1/a+w2/b)}}
      der[k]=slope;
   }
   const frames=[],count=Math.ceil(total/dt);let i=0;
   for(let j=0;j<=count;j++){const t=j/count*total;while(i<n-2&&t>rows[i+1][0])i++;const h=rows[i+1][0]-rows[i][0],u=Math.max(0,Math.min(1,(t-rows[i][0])/h)),u2=u*u,u3=u2*u;
      const values=Array.from({length:m},(_,z)=>{const k=z+1;return (2*u3-3*u2+1)*rows[i][k]+(u3-2*u2+u)*h*der[k][i]+(-2*u3+3*u2)*rows[i+1][k]+(u3-u2)*h*der[k][i+1]});
      frames.push({offset:j/count,...render(values)});
   }return frames;
 }
 async function play(){
   cancel();ensureAnchor();const epoch=generation;
   if(document.hidden)return true;
   const vb=recipient.getBoundingClientRect(),a=anchor.getBoundingClientRect();
   const l=Math.max(0,vb.left),r=Math.min(innerWidth,vb.right),t=Math.max(0,vb.top),b=Math.min(innerHeight,vb.bottom),W=r-l,H=b-t,tx=a.left+a.width/2-l,ty=a.top+a.height/2-t;
   if(W<280||H<390||a.width<10||tx<16||tx>W-10||ty<72||ty>H-45||!src.complete||!src.naturalWidth)return true;
   const flight=document.createElement('div');flight.className='signature-petal-flight';Object.assign(flight.style,{left:l+'px',top:t+'px',width:W+'px',height:H+'px'});
   const petal=new Image();petal.src=asset;petal.alt='';petal.style.width=W+'px';petal.style.height=W*.75+'px';flight.append(petal);document.body.append(flight);blessing.classList.add('signature-seal-flight');
   const end=2750;blessing.dispatchEvent(new CustomEvent('signaturesealstart',{detail:{duration:end,whooshAt:100,settleAt:2670}}));
   // C1 Bezier worldline: same velocity vectors across segment boundaries; a single
   // smooth retreat, with a continuous analytic depth curve, and no per-frame filter.
   const variant='A';
   const A=variant==='A';
   const segments=A?[
     [0,660,[2.46*W,-.52*H],[1.91*W,-.12*H],[.43*W,.54*H],[.21*W,.40*H]],
     [660,1700,[.21*W,.40*H],[-.1367*W,.1794*H],[.37*W,.105*H],[.71*W,.22*H]],
     [1700,2670,[.71*W,.22*H],[1.0271*W,.3273*H],[tx+2,ty-9],[tx+.8,ty+1.1]],
     [2670,2750,[tx+.8,ty+1.1],[tx+.701,ty+1.933],[tx,ty],[tx,ty]]
   ]:[
     [0,780,[2.12*W,-.61*H],[1.44*W,-.25*H],[.39*W,.34*H],[.24*W,.40*H]],
     [780,1780,[.24*W,.40*H],[.0477*W,.4769*H],[.37*W,.49*H],[.68*W,.43*H]],
     [1780,2670,[.68*W,.43*H],[.9559*W,.3766*H],[tx+2,ty-9],[tx+.8,ty+1.1]],
     [2670,2750,[tx+.8,ty+1.1],[tx+.692,ty+2.008],[tx,ty],[tx,ty]]
   ];
   function xyAt(ms){const row=segments.find(v=>ms<=v[1])||segments.at(-1),[lo,hi,p0,p1,p2,p3]=row,u=(ms-lo)/(hi-lo),v=1-u;return[0,1].map(k=>v*v*v*p0[k]+3*v*v*u*p1[k]+3*v*u*u*p2[k]+u*u*u*p3[k])}
   // A family's near-petal depth grows strictly monotonically. Log size never rebounds.
   // Angle is continuous and measured in-world, not multiple Euler-axis spins.
   const pose=A?[
    [0,Math.log(3.85),-44,-26,11,1],
    [250,Math.log(3.58),-23,-17,9,1],
    [480,Math.log(2.18),5,12,6,1],
    [760,Math.log(1.01),40,30,-9,1],
    [1120,Math.log(.43),84,45,-12,1],
    [1590,Math.log(.235),148,35,6,1],
    [2040,Math.log(.145),222,-18,15,1],
    [2490,Math.log(.082),310,-13,-3,1],
    [2670,Math.log((a.width/W)*1.045),341,0,0,1],
    [2750,Math.log(a.width/W),340,0,0,1]
   ]:[
    [0,Math.log(2.95),-62,-30,8,1],
    [290,Math.log(2.78),-38,-13,7,1],
    [550,Math.log(1.74),-4,10,-8,1],
    [900,Math.log(.77),51,44,-11,1],
    [1270,Math.log(.38),101,16,10,1],
    [1690,Math.log(.225),158,-26,15,1],
    [2120,Math.log(.14),241,-19,7,1],
    [2490,Math.log(.082),316,-12,-3,1],
    [2670,Math.log((a.width/W)*1.045),341,0,0,1],
    [2750,Math.log(a.width/W),340,0,0,1]
   ];
   let idx=0;const frames=curve(pose,1000/60,end,([s,rz,ry,rx,alpha])=>{const ms=idx++/Math.ceil(end/(1000/60))*end,[x,y]=xyAt(ms);return{transform:`translate3d(${x-W/2}px,${y-W*.375}px,0) rotateZ(${rz}deg) rotateY(${ry}deg) rotateX(${rx}deg) scale(${Math.exp(s)})`,opacity:alpha}});
   active=petal.animate(frames,{duration:end,fill:'both',easing:'linear'});let breezeStarted=false;const cue=()=>{if(epoch!==generation||!active)return;if(active.currentTime>=2670){breezeStarted=true;blessing.dispatchEvent(new CustomEvent('signaturesealcontact',{detail:{at:2670}}));return}sealCueRaf=requestAnimationFrame(cue)};sealCueRaf=requestAnimationFrame(cue);
   try{await active.finished}catch{} if(epoch!==generation)return false;
   flight.remove();active=null;const button=blessing.querySelector('#return-gift'),bb=button?.getBoundingClientRect();if(bb)button.style.setProperty('--cta-petal-start',(-Math.max(160,Math.min(480,bb.top-t+17)))+'px');blessing.classList.remove('signature-seal-flight');blessing.classList.add('signature-seal-landed','signature-cta-incoming');if(!breezeStarted)blessing.dispatchEvent(new CustomEvent('signaturesealcontact',{detail:{at:2670}}));cancelAnimationFrame(sealCueRaf);
   // CSS handles continuing small petal in a single true fall then stationary breeze.
   return true;
 }
 return{play,reset:cancel,ensureAnchor,ready:()=>src.decode?.().catch(()=>{})||Promise.resolve()};
}

async function downloadForPlayback(url,mime,signal,onProgress=()=>{}){
 if(!url)throw Error('高清媒体尚未准备好');
 const ctrl=new AbortController();let timer;const cancel=()=>ctrl.abort();const renew=()=>{clearTimeout(timer);timer=setTimeout(cancel,30000)};
 signal.addEventListener('abort',cancel,{once:true});if(signal.aborted)cancel();renew();
 try{const r=await fetch(url,{cache:'force-cache',credentials:'same-origin',signal:ctrl.signal});if(!r.ok)throw Error('媒体尚未准备好');
 const total=Number(r.headers.get('content-length'))||0;if(!r.body){const b=await r.blob();onProgress(b.size,b.size);return b}
 const reader=r.body.getReader(),chunks=[];let n=0;for(;;){const x=await reader.read();renew();if(x.done)break;chunks.push(x.value);n+=x.value.length;onProgress(n,total)}if(total>0&&n<total)throw Error('媒体不完整');return new Blob(chunks,{type:mime||r.headers.get('content-type')||'application/octet-stream'});
 }finally{clearTimeout(timer);signal.removeEventListener('abort',cancel)}
}

const boot=JSON.parse(document.querySelector('#page-data').textContent), page=boot.page, assets=boot.assets;
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const store={get(k,f=null){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}},del(k){try{localStorage.removeItem(k)}catch{}}};
const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');
const tokenOK=t=>typeof t==='string'&&/^[A-Za-z0-9_-]{32,128}$/.test(t);
const asset=n=>assets[n]?'/assets/'+n+(n==='film-continuous-1080.mp4'?'?v=20261225-flow1080-v4':n==='garden-loop-1080.mp4'?'?v=20261225-flow1080-loop-v2':n==='film-continuous.mp4'?'?v=20261225-continuous-v4':n==='film.mp4'?'?v=20261225-film-v3':n==='garden-loop.mp4'?'?v=20261225-v2':n==='music-selected.mp3'?'?v=20261225-selected-v1':n==='music-original-v1.mp3'?'?v=20261225-selected-v2':n==='intro-sfx-v2.mp3'?'?v=20261225-sfx-v2':(n==='mobile-mix-guard-v2.m4a'||n==='mobile-mix-guard-v2.mp3')?'?v=20261225-mobile-guard-v2':(n==='mobile-mix.mp3'||n==='mobile-mix.m4a')?'?v=20261225-mobile-v1':''):'';
const msg=(id,t,error=false)=>{let e=$(id);e.textContent=t;e.classList.toggle('error',error)};
const busy=(e,on,text)=>{if(on){e.dataset.label=e.textContent;e.textContent=text;e.disabled=true}else{e.textContent=e.dataset.label||e.textContent;e.disabled=false}};
async function api(path,method='GET',data=null,key=null){
  let headers={};if(data!==null)headers['Content-Type']='application/json';if(key)headers.Authorization='Bearer '+key;
  const r=await fetch(path,{method,headers,body:data===null?undefined:JSON.stringify(data),cache:'no-store',credentials:'same-origin'});
  let v;try{v=await r.json()}catch{throw Error('网络暂时不稳定，请重试。')}
  if(!r.ok)throw Object.assign(Error(v.error||'暂时无法完成，请重试。'),{status:r.status});return v;
}
function values(f){return Object.fromEntries(new FormData(f))}
function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e}
function saveOwnLink(id,token){let x=store.get('flowerGiftLinks',{});x[id]=token;store.set('flowerGiftLinks',x)}
async function copy(text,input){try{await navigator.clipboard.writeText(text);return true}catch{if(input){input.focus();input.select();try{return document.execCommand('copy')}catch{}}return false}}
const wishes={
 relative:[
 '愿每次相聚，\n都还有说不完的话。',
 '新岁不求多盛大，\n只愿我们常相见。',
 '这一年风雨各自走过，\n下一年，欢喜一起分享。',
 '愿往后的日子，\n有好消息，也有空见面。',
 '愿岁月宽待你，\n平常日子也有满堂笑声。'],
 friend:[
 '愿前路各自精彩，\n重逢依旧无话不谈。',
 '愿岁岁有花，\n岁岁都有你。',
 '愿我们各自奔向远方，\n也永远有见面的理由。',
 '时间把我们带去不同地方，\n却没能把我们带散。',
 '这一年有你真好，\n下一年也别走散。'],
 family:[
 '愿岁月慢些，\n团圆久些。',
 '不求岁岁都有惊喜，\n只愿年年都能团圆。',
 '新的一年，\n愿我们都平安地坐在同一张饭桌前。',
 '走过再远的路，\n愿家始终有人等候。',
 '愿我们有更多平凡的日子，\n一起吃饭，一起看天黑。'],
 lover:[
 '这一年，我们并肩走过。\n下一年，还是我们。',
 '岁月再往前走一程，\n我仍想把每一个明天留给你。',
 '愿世界盛大如初，\n我们依然紧紧相依。',
 '新年有千万种可能，\n我最想要的，是和你一起。',
 '看过旧岁的灯火，\n还想与你看尽来年的光。'],
 far:[
 '愿下一次相见，\n比想念更早。',
 '愿山海虽远，\n心意常在。',
 '愿归途不远，\n所念皆相见。',
 '愿远方有暖，\n回家有灯。',
 '愿我们隔着山河，\n仍共享同一个春天。'],
 bestie:["愿我们各自长大，\n一见面还是小孩。", "愿每次见面，\n都能把心事说成笑话。", "愿你有人疼，\n更有做自己的底气。", "愿我们有新的故事，\n还是彼此的老朋友。", "愿各自闪闪发光，\n也为彼此留个座。"],
 brother:["愿我们各有前程，\n回头还是老兄弟。", "这一年各有奔波，\n来年有空，老地方见。", "愿你一路有成，\n难的时候也来找我。", "愿你扛过的风雨，\n都变成前路的底气。", "愿我们不必天天联系，\n相见依然如少年。"],
 parents:["从前你们牵我的手，\n今后换我陪你们走。", "愿你们少些操劳，\n多为自己过日子。", "愿我回家的每一程，\n都有你们笑着开门。", "愿岁月慢一点，\n让我们多过几个春天。", "新岁最大的愿望，\n是你们平安又自在。"],
 teacher:["您当年点亮的灯，\n仍在照着我前行。", "愿您的春天不只在讲台，\n也在自己的日子里。", "愿您岁岁有桃李，\n日日有欢喜。", "您教我望见远方，\n愿您也心有山海。", "愿您给过的温柔，\n被新岁温柔归还。"],
 colleague:["愿我们忙得有成果，\n也闲得有生活。", "愿每一份认真，\n都能开出自己的花。", "愿新的每一程，\n做事顺心，收工开心。", "谢谢这一年并肩，\n愿来年各有好消息。", "愿工作里有默契，\n下班后各有天地。"],
 self:["新年第一束花，\n送给一路走来的我。", "感谢过去的我，\n把我带到了今天。", "愿我有出发的勇气，\n也有安心停下的自由。", "愿来年不只更努力，\n也能更喜欢自己。", "愿我慢一些也相信，\n花会在自己的时节开。"],
 fans:["隔着一方屏幕，\n愿我们都走进自己的春天。", "未曾谋面，幸得同行。\n愿新岁各自盛放。", "愿你每一次勇敢出发，\n都能走到自己想去的地方。", "这一年，有幸与你相伴。\n下一年，愿你自在如风。", "愿平凡的每一天，\n都值得你为自己鼓掌。"]
};
const templates=Object.fromEntries(Object.entries(wishes).map(([k,v])=>[k,v[0]]));
const legacyTemplates={friend:'愿新的一年，你平安健康，心中有光。想见的人总能见面，想做的事慢慢实现。新年快乐，愿我们年年都还惦记彼此。',family:'愿新的一年家人平安健康，常常相聚，有说不完的家常。你们平安，就是我最大的底气。新年快乐！',far:'隔着再远，也想把新年的第一束花送给你。愿你平安顺遂，想见的人都能见，新的一年我们常常联系。',custom:'把新年的第一束花送给你。愿2027的你健康自在、花开有光，新年快乐。'};
function readDraft(){const d=store.get('flowerDraft',{sender:'',name:'',message:templates.friend,kind:'friend'});if(d.message===legacyTemplates[d.kind]&&templates[d.kind])d.message=templates[d.kind];return d}
function fillForm(f,v){for(let k of ['sender','name','message'])f.elements[k].value=v[k]||'';f.elements.kind.value=wishes[v.kind]?v.kind:'friend'}
function inputDraft(f){let d=values(f);store.set('flowerDraft',d);return d}
function requireGift(d){if(!d.sender.trim()||!d.message.trim()||[...d.sender.trim()].length>12||[...d.name.trim()].length>12||[...d.message.trim()].length>180)throw Error('请填写署名和祝福，署名及称呼最多12字。');return d}
let createBusy=false;async function createGift(d,button,where){if(createBusy)return;const old=store.get('flowerLastCreated'),finger=JSON.stringify(d);if(old?.finger===finger&&tokenOK(old.token)){location.replace('/create?ready=1');return}let key=store.get('flowerOwnerKey');if(!tokenOK(key)){key=random();if(!store.set('flowerOwnerKey',key))throw Error('这台浏览器不能保存管理钥匙，请允许本机存储后重试。')}let prev=store.get('flowerCreatePending');if(prev?.finger!==finger){prev={token:random(),finger};store.set('flowerCreatePending',prev)}createBusy=true;busy(button,true,'正在准备你的花信……');try{const r=await api('/api/gifts','POST',{...d,ownerKey:key,giftToken:prev.token});saveOwnLink(r.id,r.token);store.del('flowerCreatePending');store.set('flowerLastCreated',{id:r.id,token:r.token,finger});location.replace('/create?ready=1')}catch(e){msg(where,'还没保存成功，你写的话已留在这台设备。'+e.message,true)}finally{createBusy=false;busy(button,false)}}
if(page==='create'){
 const f=$('#gift-form');fillForm(f,readDraft());const container=$('#wish-presets'),editor=$('#custom-editor'),customBtn=$('#custom-wish');let customText=store.get('flowerCustomText',''),priorKind=f.elements.kind.value;
 function count(){ $('#gift-count').textContent=[...f.elements.message.value].length+' / 180 字';$('#draft-letter-to').textContent=f.elements.name.value.trim()?'致 '+f.elements.name.value.trim():'送给你';$('#draft-letter-message').textContent=f.elements.message.value||'写下你想送出的祝福。';$('#draft-letter-signature').textContent='— '+(f.elements.sender.value.trim()||'你的落款')}
 function paintChoices(custom=false){
  let current=f.elements.message.value,kind=f.elements.kind.value,list=wishes[kind]||wishes.friend;
  container.replaceChildren();
  for(let text of list){const b=el('button',undefined,'wish-option');b.type='button';b.setAttribute('aria-pressed',String(!custom&&current===text));
   const textEl=el('span',text,'wish-copy');b.append(textEl);b.onclick=()=>{if(!editor.hidden){customText=f.elements.message.value;store.set('flowerCustomText',customText)}f.elements.message.value=text;paintChoices(false);inputDraft(f);count()};container.append(b)}
  container.append(customBtn);customBtn.setAttribute('aria-pressed',String(custom));editor.hidden=!custom;count()
 }
 const preset=(wishes[f.elements.kind.value]||[]).includes(f.elements.message.value);if(!preset)customText=f.elements.message.value;paintChoices(!preset);
 customBtn.onclick=()=>{if(!editor.hidden)return;f.elements.message.value=customText||'';paintChoices(true);inputDraft(f);f.elements.message.focus()};
 f.addEventListener('input',e=>{if(e.target===f.elements.message&&!editor.hidden){customText=e.target.value;store.set('flowerCustomText',customText)}inputDraft(f);count()});
 f.addEventListener('change',e=>{if(e.target.name==='kind'){if(!editor.hidden){customText=f.elements.message.value;store.set('flowerCustomText',customText)}if(e.target.value==='self'){if(!f.elements.name.value.trim())f.elements.name.value='自己';if(!f.elements.sender.value.trim())f.elements.sender.value='此刻的自己'}else if(priorKind==='self'){if(f.elements.name.value==='自己')f.elements.name.value='';if(f.elements.sender.value==='此刻的自己')f.elements.sender.value=''}priorKind=e.target.value;f.elements.message.value=templates[e.target.value]||templates.friend;paintChoices(false)}inputDraft(f);count()});
 f.addEventListener('submit',e=>{e.preventDefault();try{createGift(requireGift(inputDraft(f)),$('#create-gift-now'),'#create-status').catch(e=>msg('#create-status',e.message,true))}catch(e){msg('#create-status',e.message,true)}});
 $('#preview-gift').onclick=()=>{try{requireGift(inputDraft(f));location.assign('/preview?compose=1')}catch(e){msg('#create-status',e.message,true)}};
 const last=store.get('flowerLastCreated');if(new URLSearchParams(location.search).has('ready')&&tokenOK(last?.token)){const l=(boot.publicOrigin||location.origin)+'/g/'+last.token;$('#create').classList.add('share-ready');f.hidden=true;$('#gift-link').value=l;$('#open-gift').href=l;$('#created').hidden=false;
 $('#link-scope').textContent=/^192\.168\./.test(location.hostname)?'局域网测试花信 · 同一 Wi-Fi 内可以打开，暂非公网链接。':(['127.0.0.1','localhost'].includes(location.hostname)?'本机预览链接 · 其他设备暂不能打开，正式部署后可分享。':'把链接发给想念的人即可，花园钥匙请自己珍藏。');
 $('#copy-gift').onclick=async()=>{let ok=await copy(l,$('#gift-link'));$('#copy-gift').textContent=ok?'已复制花信链接':'请长按复制链接'};
 if(typeof navigator.share==='function'){$('#share-gift').hidden=false;$('#share-gift').onclick=async()=>{try{await navigator.share({title:'2027 · 第一束花',text:'把新年的第一束花送给你',url:l})}catch(e){if(e.name!=='AbortError')$('#copy-gift').click()}}}
 $('#new-gift').onclick=()=>{const draft=readDraft();store.set('flowerDraft',{sender:draft.kind==='self'&&draft.sender==='此刻的自己'?'':draft.sender||'',name:'',message:templates.friend,kind:'friend'});store.del('flowerLastCreated');store.del('flowerCreatePending');location.replace('/create')};window.scrollTo(0,0);}

}
function showBlessing(d){$('.opening-kicker').textContent=d.kind==='self'?'给自己的2027新年花信':'给你的2027新年花信';$('#to').textContent=d.name?'致 '+d.name:'';$('#to').hidden=!d.name;$('#from').textContent='来自'+(d.sender||'惦记你的人');$('#dedication').textContent=d.name?'致 '+d.name:'';$('#dedication').hidden=!d.name;$('#signature').textContent='— '+(d.sender||'惦记你的人');$('#message').textContent=d.message;$('#blessing').classList.toggle('long-message',[...d.message].length>42)}
const currentGiftToken=page==='gift'?location.pathname.split('/')[2]:null;
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
// The visual peak and the music gain cue share the exact same film timeline.
// sourceHighlightAt is filled only when a user-supplied new track has been auditioned and its climax timed.
const filmCue={turnStart:6.70,climaxAt:8.60,turnEnd:8.44,writingAt:8.52,sourceHighlightAt:8.60,musicIsTemporary:false,musicLoopStart:12,musicLoopEnd:48};
const clamp01=x=>Math.min(1,Math.max(0,x)),ease=x=>{x=clamp01(x);return x*x*(3-2*x)};

const localPreviewReply=page==='preview'&&boot.localPreviewReply&&['127.0.0.1','localhost'].includes(location.hostname)&&readDraft().name?.trim()==='傻姑娘';
if(page==='preview'||page==='gift'){
 const d=page==='preview'?readDraft():boot.gift;showBlessing(d);
 if(page==='preview'){ $('#preview-toolbar').hidden=false;$('#preview-confirm').hidden=false;$('#return-gift').disabled=!localPreviewReply;$('#preview-confirm').onclick=()=>{try{createGift(requireGift(d),$('#preview-confirm'),'#accept-note').catch(e=>msg('#accept-note',e.message,true))}catch(e){msg('#accept-note',e.message,true)}} }
 const opening=$('#opening'),movie=$('#movie'),blessing=$('#blessing'),replay=$('#replay');let playing=false,autoEligible=true,sceneStarted=false,entryPending=false,useContinuous=Boolean(asset('film-continuous-1080.mp4')),mediaUnavailable=false,qualityTimer=0,movieBlobURL='',mobileBlobURL='',groupBlobURL='',prepEpoch=0,prepAbort=null,prepStage='probe',prepExpected=0,prepDone=0,prepStarted=0,prepPercent=0,mainPrepared=false,audioPrepared=false,groupPrepared=false;
 const filmSource=()=>mediaUnavailable?'':movieBlobURL||asset('film-continuous-1080.mp4');
 const gardenSource=()=>asset('garden-loop-1080.mp4');

 const motion=$('#garden-motion'),musicToggle=$('#music-toggle'),more=$('#more-toggle'),masthead=$('#year-masthead'),morph=$('#year-morph'),entryAction=$('#entry-action'),farewell=$('#farewell-caption'),cinema=$('#cinema-stage');let entryTimer=0;
 function dismissEntry(immediate=false){clearTimeout(entryTimer);if(immediate)farewell.classList.add('departing');entryAction.classList.add('revealed');const done=()=>{entryAction.hidden=true;$('#begin-gift').hidden=true};if(immediate)done();else entryTimer=setTimeout(done,360)}
 const messageNode=$('#message'),quote=d.message;
 const seal=createSignatureSeal({blessing,signature:$('#signature'),recipient:$('#recipient'),asset:'/assets/signature-petal.webp?v=20261225-seal1'});
 const bloom=createSignatureVideoOverlay({blessing,recipient:$('#recipient'),defer:true,sources:{webmAlpha:'/assets/bloom-overlay-v21.webm?v=20261225-bloom-final1',hevcAlpha:'/assets/bloom-overlay-v21.mov?v=20261225-bloom-final1',green:'/assets/bloom-overlay-v1-green.mp4?v=20261225-bloom-final1'},peakAt:2.670,onError:()=>{blessing.dataset.bloomFallback='unavailable'}});
 const tracked=createTrackedCTAPetal({blessing,recipient:$('#recipient'),defer:true,asset:'/assets/bloom-cta-atlas-v1.png?v=20261225-bloom-final1',spec:{"sourceWidth":720,"sourceHeight":1280,"columns":5,"rows":6,"cellWidth":190,"cellHeight":340,"fps":24,"startTime":6.208333333333333,"restFrame":12,"frames":[{"center":{"x":528.4113034072471,"y":1010.2925905895079},"centerInTile":{"x":58.411303407247146,"y":70.29259058950788},"boxWidth":74},{"center":{"x":530.360924482666,"y":1016.6944369793066},"centerInTile":{"x":60.36092448266595,"y":76.6944369793066},"boxWidth":70},{"center":{"x":532.1408450704225,"y":1023.7034127843987},"centerInTile":{"x":62.14084507042253,"y":83.70341278439867},"boxWidth":68},{"center":{"x":534.2636241610738,"y":1030.451812080537},"centerInTile":{"x":64.26362416107384,"y":90.45181208053691},"boxWidth":66},{"center":{"x":536.2571045576408,"y":1037.6163538873996},"centerInTile":{"x":66.25710455764079,"y":97.61635388739955},"boxWidth":66},{"center":{"x":538.1203308431163,"y":1044.5184098185698},"centerInTile":{"x":68.12033084311634,"y":104.51840981856981},"boxWidth":64},{"center":{"x":540.3318096262436,"y":1052.112395805324},"centerInTile":{"x":70.33180962624363,"y":112.11239580532401},"boxWidth":64},{"center":{"x":542.4070964247021,"y":1059.4750812567713},"centerInTile":{"x":72.4070964247021,"y":119.47508125677132},"boxWidth":64},{"center":{"x":544.6780634573304,"y":1067.1922866520788},"centerInTile":{"x":74.67806345733038,"y":127.19228665207879},"boxWidth":64},{"center":{"x":546.8787878787879,"y":1074.6257992771755},"centerInTile":{"x":76.87878787878788,"y":134.62579927717547},"boxWidth":62},{"center":{"x":549.2453204764606,"y":1082.6619398752127},"centerInTile":{"x":79.24532047646062,"y":142.66193987521274},"boxWidth":62},{"center":{"x":551.5945558739255,"y":1090.4590257879656},"centerInTile":{"x":81.59455587392551,"y":150.45902578796563},"boxWidth":62},{"center":{"x":554.0065828845003,"y":1098.411131059246},"centerInTile":{"x":84.00658288450029,"y":158.41113105924592},"boxWidth":60},{"center":{"x":556.3184772516249,"y":1106.4515629835964},"centerInTile":{"x":86.31847725162493,"y":166.45156298359643},"boxWidth":60},{"center":{"x":558.8967617826227,"y":1115.127925617185},"centerInTile":{"x":88.89676178262266,"y":175.12792561718493},"boxWidth":62},{"center":{"x":561.5998636673484,"y":1123.5777096114518},"centerInTile":{"x":91.59986366734836,"y":183.57770961145184},"boxWidth":64},{"center":{"x":564.085569253082,"y":1132.248730964467},"centerInTile":{"x":94.08556925308199,"y":192.2487309644671},"boxWidth":67},{"center":{"x":566.5548662272198,"y":1140.9612252811166},"centerInTile":{"x":96.5548662272198,"y":200.96122528111664},"boxWidth":68},{"center":{"x":569.691132795927,"y":1150.678404751803},"centerInTile":{"x":99.69113279592705,"y":210.6784047518031},"boxWidth":70},{"center":{"x":572.5535140101057,"y":1159.9595774000918},"centerInTile":{"x":102.55351401010569,"y":219.9595774000918},"boxWidth":73},{"center":{"x":575.5020661157025,"y":1169.439049586777},"centerInTile":{"x":105.50206611570252,"y":229.43904958677695},"boxWidth":76},{"center":{"x":578.1528735632183,"y":1178.943103448276},"centerInTile":{"x":108.15287356321835,"y":238.9431034482759},"boxWidth":78},{"center":{"x":581.184858044164,"y":1188.9375394321767},"centerInTile":{"x":111.184858044164,"y":248.93753943217666},"boxWidth":83},{"center":{"x":585.9934795494961,"y":1196.2323651452282},"centerInTile":{"x":115.9934795494961,"y":256.2323651452282},"boxWidth":88},{"center":{"x":588.6942970822281,"y":1206.7029177718832},"centerInTile":{"x":118.6942970822281,"y":266.7029177718832},"boxWidth":92},{"center":{"x":592.8481481481482,"y":1217.2888888888888},"centerInTile":{"x":122.8481481481482,"y":277.2888888888888},"boxWidth":94}]}});
 const longest=Math.max(...quote.split('\n').map(line=>[...line].length));if(longest>12&&longest<=17&&[...quote].length<=42)messageNode.style.setProperty('--quote-line-width',String(longest+1));
 if(document.fonts?.load)document.fonts.load('400 26px "NewYear Hand MaokenKai"',quote).catch(()=>{});
 function lockLetterIfLate(){if(document.fonts&&!document.fonts.check('400 26px "NewYear Hand MaokenKai"',quote))messageNode.style.fontFamily='"NewYear Letter","Kaiti SC","STKaiti","KaiTi","Noto Serif CJK SC","Songti SC",serif'}
 // The drifting petals are independent of the video, with depth rather than uniform particle rain.
 const flowerPetals={
  behind:[[4,13,18,-3,.29,34,-38],[17,21,22,-15,.33,42,45],[28,10,16,-5,.22,-27,-55],[47,17,19,-12,.24,28,33],[62,12,23,-4,.20,-35,-27],[75,24,20,-15,.27,58,82],[89,16,17,-11,.30,-28,24],[95,9,21,-19,.19,-50,-31]],
  near:[[4,60,19,-8,.30,33,74],[87,52,22,-19,.28,-30,-42],[97,75,26,-14,.22,-52,67],[38,35,27,-4,.13,48,-58]]
 };
 function preparePetals(){
  if(reduceMotion.matches)return;
  for(const [layer,rows] of Object.entries(flowerPetals)){const box=$('#petals-'+layer);if(box.childElementCount)continue;rows.forEach(([x,size,duration,delay,alpha,drift,tilt],i)=>{
   const elp=el('span',undefined,'petal');elp.style.setProperty('--x',x+'%');elp.style.setProperty('--size',size+'px');elp.style.setProperty('--dur',duration+'s');elp.style.setProperty('--delay',delay+'s');elp.style.setProperty('--alpha',String(Math.min(.52,alpha*1.28)));elp.style.setProperty('--drift',drift+'px');elp.style.setProperty('--tilt',tilt+'deg');const leaf=el('i',undefined,'petal-shape variant-'+i%3);elp.append(leaf);box.append(elp)
  })}
 }
 preparePetals();
 document.addEventListener('visibilitychange',()=>blessing.classList.toggle('petals-paused',document.hidden));
 reduceMotion.addEventListener('change',()=>{if(!reduceMotion.matches)preparePetals()});

 let written=false,writeTimer=0,quoteAnimation=0,frameTick=0;
 // Fixed semantic line layout: visual ink reveal never determines or changes wrapping.
 const graphemes=line=>typeof Intl.Segmenter==='function'?[...new Intl.Segmenter('zh',{granularity:'grapheme'}).segment(line)].map(x=>x.segment):Array.from(line);
 function quoteLayout(){
  const node=$('.blessing-copy'),style=getComputedStyle(messageNode),fontSize=parseFloat(style.fontSize)||29,spacing=parseFloat(style.letterSpacing)||0;
  const frame=Math.min(innerWidth,600,460)-42,width=Math.max(160,node.clientWidth?node.clientWidth-parseFloat(getComputedStyle(node).paddingLeft)-parseFloat(getComputedStyle(node).paddingRight):frame);
  const c=document.createElement('canvas').getContext('2d');c.font=style.fontWeight+' '+fontSize+'px '+style.fontFamily;
  const measure=x=>c.measureText(x).width+spacing*Math.max(0,graphemes(x).length-1),endP=/[，。！？；：、,.!?;:…）)」』】》〉]$/u,leadP=/^[，。！？；：、,.!?;:…）)」』】》〉]/u,openP=/[（(「『【《〈]$/u;
  function wordTokens(line){let raw=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter('zh',{granularity:'word'}).segment(line)].map(x=>x.segment):graphemes(line),tokens=[];let pending='';for(const token of raw){if(openP.test(token)){pending+=token;continue}if(leadP.test(token)&&tokens.length){tokens[tokens.length-1]+=pending+token;pending='';continue}tokens.push(pending+token);pending=''}if(pending)tokens.push(pending);return tokens}
  function rows(line){if(!line)return[{text:'',scale:1}];if(measure(line)<=width+.5)return[{text:line,scale:1}];
   const src=wordTokens(line),tokens=[];for(const w of src){if(measure(w)>width/0.89){for(const g of graphemes(w)){if(leadP.test(g)&&tokens.length)tokens[tokens.length-1]+=g;else tokens.push(g)}}else tokens.push(w)}
   const n=tokens.length,memo=new Map();function best(i){if(i===n)return {cost:0,rows:[]};if(memo.has(i))return memo.get(i);let out=null;for(let j=i+1;j<=n;j++){const text=tokens.slice(i,j).join(''),w=measure(text),count=graphemes(text.trim()).length;if(w>width*1.075&&j>i+1)break;if(w>width*1.13)continue;const scale=Math.min(1,width/Math.max(1,w));if(scale<.89)continue;const rest=best(j);if(!rest)continue;const rag=(1-Math.min(w,width)/width)**2,breakPenalty=j===n?0:endP.test(text)?0:28,orphan=j===n&&i>0&&count<3?210:0;const cost=32+rag*16+breakPenalty+orphan+(1-scale)*120+rest.cost;if(!out||cost<out.cost)out={cost,rows:[{text,scale},...rest.rows]}}memo.set(i,out);return out}
   return best(0)?.rows||[{text:line,scale:Math.max(.72,width/measure(line))}]
  }
  return {groups:quote.split('\n').map(rows),width,fontSize}
 }
 function buildQuote(animate){const layout=quoteLayout();messageNode.replaceChildren();const plan=[];let clock=0;layout.groups.forEach((rows,lineIndex)=>{if(lineIndex)messageNode.append(document.createTextNode('\n'));const logical=rows.map(r=>r.text).join(''),visible=graphemes(logical).filter(c=>c.trim().length),n=visible.length,lineDuration=n<=9?Math.min(3100,2550+n*52):Math.min(4450,2800+n*55),step=n>1?Math.max(95,(lineDuration-730)/(n-1)):0;let glyphIndex=0,lineEnd=clock;
  rows.forEach((row,rowIndex)=>{const wrap=el('span',undefined,'quote-line');wrap.dataset.logicalLine=String(lineIndex);wrap.dataset.row=String(rowIndex);if(row.scale<.999)wrap.style.fontSize=(layout.fontSize*row.scale).toFixed(3)+'px';for(const c of graphemes(row.text)){if(!c.trim()){wrap.append(document.createTextNode(c));continue}const punct=/^[，。！？；、：,.!?;:]$/.test(c),seed=c.codePointAt(0)%7,duration=punct?310:660+seed*25,when=clock+glyphIndex*step,g=el('span',c,'ink-glyph');g.setAttribute('aria-hidden','true');g.dataset.line=String(lineIndex);g.style.setProperty('--ink',animate?'0':'1');plan.push({g,when,duration});wrap.append(g);glyphIndex++;lineEnd=Math.max(lineEnd,when+duration)}messageNode.append(wrap)});clock=lineEnd+(lineIndex<layout.groups.length-1?650:0)});messageNode.dataset.lineCount=String(layout.groups.reduce((n,g)=>n+g.length,0));messageNode.dataset.layoutWidth=String(layout.width);messageNode.setAttribute('aria-label',quote);return{plan,duration:clock};}
 function renderQuotePlain(){buildQuote(false);messageNode.removeAttribute('title')}
 function finishWriting(){if($('.signature-petal-flight'))seal.reset();clearTimeout(writeTimer);cancelAnimationFrame(quoteAnimation);written=true;if(messageNode.querySelector('.quote-line')){for(const g of $$('.ink-glyph',messageNode))g.style.setProperty('--ink','1')}else renderQuotePlain();blessing.classList.remove('writing','writing-complete');messageNode.removeAttribute('title')}
 function animateWriting(){
  
  seal.reset();cancelAnimationFrame(quoteAnimation);clearTimeout(writeTimer);written=false;
  const {plan,duration}=buildQuote(true);if(!plan.length){finishWriting();return}blessing.classList.add('writing');blessing.classList.remove('writing-complete');
  const begin=performance.now()+Math.max(0,(filmCue.writingAt-(useContinuous?movie.currentTime:8))*1000);
  const tick=now=>{let elapsed=now-begin;for(const p of plan){const fraction=clamp01((elapsed-p.when)/p.duration);const ink=fraction<.12?fraction*.65:ease(fraction);p.g.style.setProperty('--ink',String(fraction>=1?1:ink))}if(elapsed<duration)quoteAnimation=requestAnimationFrame(tick);else{written=true;blessing.classList.add('writing-complete');seal.play().then(ok=>{if(ok)finishWriting()})}};quoteAnimation=requestAnimationFrame(tick)
 }
 window.addEventListener('resize',()=>{if(tailVisible&&!blessing.classList.contains('writing')&&!blessing.classList.contains('signature-seal-flight'))renderQuotePlain()});
 // One persistent SVG lives above both scenes. Its final numeral is deformed in-place, never replaced by a second layer.
 const pathFor=points=>'M'+points.map(p=>p.map(v=>v.toFixed(2)).join(',')).join('L')+'Z';
 const holeCenter=YEAR_SHAPES.hole.reduce((sum,p)=>[sum[0]+p[0]/YEAR_SHAPES.hole.length,sum[1]+p[1]/YEAR_SHAPES.hole.length],[0,0]);
 let lastMorph=-1;
 function paintYear(progress,light,force=false){
  const q=clamp01(progress);
  if(force||(q===0||q===1)&&q!==lastMorph||Math.abs(q-lastMorph)>.002){
   let d;
   if(q<=0)d=YEAR_SHAPES.initial;else if(q>=1)d=YEAR_SHAPES.final;else{
    d=pathFor(YEAR_SHAPES.six.map((a,i)=>[a[0]+(YEAR_SHAPES.seven[i][0]-a[0])*q,a[1]+(YEAR_SHAPES.seven[i][1]-a[1])*q]));
    const hole=1-ease(q/.42);if(hole>.005)d+=pathFor(YEAR_SHAPES.hole.map(p=>[holeCenter[0]+(p[0]-holeCenter[0])*hole,holeCenter[1]+(p[1]-holeCenter[1])*hole]));
   }
   morph.setAttribute('d',d);const sheen=Math.sin(Math.PI*q)**2;morph.style.stroke=sheen>.001?'rgba(220,177,99,'+(.66*sheen).toFixed(3)+')':'none';morph.style.strokeWidth='.75px';morph.style.strokeLinejoin='round';lastMorph=q;masthead.dataset.progress=q.toFixed(4);
  }
  const t=clamp01(light),a=[245,239,227],b=[37,66,59];masthead.style.color='rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')+')';
  masthead.style.filter=t>=.999?'none':'drop-shadow(0 1px 10px rgba(16,38,36,'+(.22*(1-t)).toFixed(3)+'))';
  masthead.setAttribute('aria-label',q>=.995?'2027 新年快乐':'2026，迎接2027')
 }
 const invitation=$('.opening-copy');let yearArrived=false;
 const outCubic=x=>1-Math.pow(1-clamp01(x),3);
 function yearMotion(opacity,drop,drift,scale=1,reveal=1){masthead.style.opacity=String(opacity);masthead.style.setProperty('--year-drop',String(drop));masthead.style.setProperty('--year-drift',drift+'px');masthead.style.setProperty('--year-scale',String(scale));masthead.style.setProperty('--year-reveal',String(reveal));}
 function resetYear(){cancelAnimationFrame(frameTick);yearArrived=false;paintYear(0,0,true);masthead.classList.remove('year-arriving');farewell.classList.remove('departing');yearMotion(1,0,0);invitation.style.opacity='1';invitation.style.transform='none';cinema.style.setProperty('--letter-veil','0')}
 function finishYear(){cancelAnimationFrame(frameTick);yearArrived=true;paintYear(1,1);farewell.classList.add('departing');masthead.classList.remove('year-arriving');yearMotion(1,1,0);invitation.style.opacity='0';cinema.style.setProperty('--letter-veil','1')}
 function drawYear(){
  if((!playing&&!(useContinuous&&tailVisible&&!yearArrived))||movie.paused||movie.ended)return;
  const t=movie.currentTime;if(useContinuous&&t>=8&&!tailVisible)showTail(true,true,true);
  if(t<.96){let p=ease((t-.12)/.84),pText=ease((t-.06)/.9);yearMotion(1-p,0,-10*p,1-.01*p);invitation.style.opacity=String(1-pText);invitation.style.transform='translate3d(0,'+(-10*pText)+'px,0)';}
  else if(t<filmCue.turnStart){yearMotion(0,0,-10,.99);invitation.style.opacity='0';invitation.style.transform='translate3d(0,-10px,0)';farewell.classList.add('departing');}
  else if(t<filmCue.turnEnd){if(lastMorph!==1){paintYear(1,1);masthead.style.filter='none';farewell.classList.add('departing');}let p=ease((t-filmCue.turnStart)/(filmCue.turnEnd-filmCue.turnStart)),appearance=ease((t-filmCue.turnStart)/.69),reveal=outCubic((t-filmCue.turnStart)/.83),a=[180,160,125],b=[37,66,59];masthead.classList.add('year-arriving');masthead.style.color='rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*appearance)).join(',')+')';yearMotion(appearance,1,10*(1-outCubic((t-filmCue.turnStart)/(filmCue.turnEnd-filmCue.turnStart))),1,reveal);}
  else if(!yearArrived){finishYear()}
  cinema.style.setProperty('--letter-veil',String(ease((t-4.65)/1.7)));updateMusicCue(t);if(tailVisible&&yearArrived)return;frameTick=requestAnimationFrame(drawYear)
 }

 resetYear();
 let tailVisible=false,loopReady=false,loopFailed=false,motionRevealPending=false;
 const prepareLoop=()=>{if(useContinuous||!gardenSource()||loopFailed||document.hidden||loopReady)return;loopReady=true;motion.preload='auto';motion.src=gardenSource();motion.load()};
 const syncLoop=()=>{
  if(useContinuous&&tailVisible&&!movie.paused&&!movie.error){syncSound();return}
  if(!gardenSource()||loopFailed||document.hidden||!tailVisible||playing){motion.pause();if(tailVisible&&(!gardenSource()||loopFailed))cinema.classList.add('static-tail');return}
  prepareLoop()
  motion.play().then(()=>{if(!tailVisible||playing||document.hidden){motion.pause();return}
   if(motion.classList.contains('playing')){syncSound();return}
   if(motionRevealPending)return;motionRevealPending=true;
   const reveal=()=>{motionRevealPending=false;if(!tailVisible||playing||motion.paused)return;cinema.classList.remove('static-tail');motion.classList.add('playing');syncSound()};
   if(typeof motion.requestVideoFrameCallback==='function'){motion.requestVideoFrameCallback(reveal);setTimeout(()=>{if(motionRevealPending&&motion.readyState>=2&&!motion.paused&&motion.currentTime>0)reveal()},300)}else requestAnimationFrame(reveal)
  }).catch(()=>{motion.classList.remove('playing');if(tailVisible&&!movie.classList.contains('playing'))cinema.classList.add('static-tail')})
 };
 motion.addEventListener('error',()=>{loopFailed=true;motionRevealPending=false;motion.classList.remove('playing');motion.pause();if(tailVisible)cinema.classList.add('static-tail')});
 new IntersectionObserver(entries=>{tailVisible=!blessing.classList.contains('tail-standby')&&entries[0].isIntersecting&&entries[0].intersectionRatio>.2;syncLoop()},{threshold:[0,.21,.8]}).observe(blessing);
 // Audio remains opt-in. A single user-activated Web Audio context allows later timed transitions without synthetic clicks.
 const soundFiles={music:'music-original-v1.mp3',intro:asset('intro-sfx-v2.mp3')?'intro-sfx-v2.mp3':'intro-sfx.mp3',garden:'garden-sfx.mp3'};
 const selectedMusic=soundFiles.music==='music-original-v1.mp3',climaxLoop=soundFiles.music==='music-original-v1.mp3',soundAvailable=Object.values(soundFiles).some(n=>asset(n));
 const AudioContextType=window.AudioContext||window.webkitAudioContext;
 const iosNative=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 const aacMobile='mobile-mix-original.m4a',mp3Mobile='mobile-mix-original.mp3';let mobileFile=asset(aacMobile)&&document.createElement('audio').canPlayType('audio/mp4; codecs="mp4a.40.2"')?aacMobile:asset(mp3Mobile)?mp3Mobile:soundFiles.music;
 let nativeAudio=null,nativeLive=false,nativePending=false,nativeError='',nativeLooping=false,nativeBlocked=false,nativeRetry=0,nativeRecoveryTimer=0,nativeSeekTimer=0,nativeRaf=0;
 const nativeMayPlay=()=>iosNative&&sceneStarted&&soundWanted&&!document.hidden;
 function clearNativeRecovery(){clearTimeout(nativeRecoveryTimer);nativeRecoveryTimer=0;clearTimeout(nativeSeekTimer);nativeSeekTimer=0}
 function recoverNative(reason,delay=180){if(!nativeMayPlay()||nativeBlocked||nativeRecoveryTimer||nativeRetry>=2)return;nativePending=true;soundStatus();nativeRecoveryTimer=setTimeout(()=>{nativeRecoveryTimer=0;if(!nativeMayPlay()||nativeBlocked)return;if(nativeAudio.ended){seekNativeLoop(true);return}if(nativeAudio.paused){nativeRetry++;startNative(false,true)}else{nativeLive=nativeAudio.readyState>=2;nativePending=!nativeLive;soundStatus()}},delay)}
 function nativeReady(){if(nativeAudio)return nativeAudio;nativeAudio=new Audio();nativeAudio.id='mobile-native-audio';nativeAudio.preload='auto';nativeAudio.playsInline=true;nativeAudio.loop=false;nativeAudio.muted=false;nativeAudio.src=mobileBlobURL||asset(mobileFile);nativeAudio.setAttribute('aria-hidden','true');nativeAudio.style.position='absolute';nativeAudio.style.width='0';nativeAudio.style.height='0';nativeAudio.style.opacity='0';nativeAudio.style.pointerEvents='none';document.body.append(nativeAudio);
  nativeAudio.addEventListener('playing',()=>{nativeLive=true;nativePending=false;nativeBlocked=false;nativeRetry=0;nativeError='';clearTimeout(nativeRecoveryTimer);nativeRecoveryTimer=0;syncNative();soundStatus()});
  for(const e of ['waiting','stalled','seeking'])nativeAudio.addEventListener(e,()=>{if(nativeMayPlay()){nativePending=true;nativeLive=false;soundStatus()}});
  nativeAudio.addEventListener('pause',()=>{nativeLive=false;if(nativeMayPlay()){nativePending=true;if(!nativeLooping&&!nativeAudio.ended)recoverNative('unexpected-pause')}else nativePending=false;soundStatus()});
  nativeAudio.addEventListener('seeked',()=>{nativeLooping=false;clearTimeout(nativeSeekTimer);nativeSeekTimer=0;if(nativeMayPlay()){if(nativeAudio.paused)recoverNative('seeked-paused',40);else{nativeLive=nativeAudio.readyState>=2;nativePending=!nativeLive;soundStatus()}}});
  nativeAudio.addEventListener('canplay',()=>{if(nativeMayPlay()&&!nativeAudio.paused){nativeLive=true;nativePending=false;soundStatus()}});
  nativeAudio.addEventListener('error',()=>{nativeLive=false;nativePending=false;nativeError='media-error';const backup=asset(mp3Mobile)?mp3Mobile:null;if(mobileFile.endsWith('.m4a')&&backup){let offset=nativeAudio.currentTime;mobileFile=backup;nativePending=true;nativeAudio.addEventListener('loadedmetadata',()=>{try{nativeAudio.currentTime=Math.min(offset,nativeAudio.duration-.1)}catch{}if(nativeMayPlay())startNative(false,true)},{once:true});nativeAudio.src=asset(mobileFile);nativeAudio.load()}soundStatus()});
  nativeAudio.addEventListener('ended',()=>{nativeLive=false;nativePending=true;if(nativeMayPlay())seekNativeLoop(true);else soundStatus()});
  nativeAudio.addEventListener('timeupdate',()=>seekNativeLoop(false));return nativeAudio
 }
 function seekNativeLoop(ended=false){if(!nativeAudio||!selectedMusic||!nativeMayPlay()||nativeBlocked||nativeLooping&&!ended)return;const duration=nativeAudio.duration;if(!Number.isFinite(duration))return;const end=Math.min(filmCue.musicLoopEnd,duration),period=end-filmCue.musicLoopStart;if(period<=0)return;if(ended||nativeAudio.currentTime>=end){nativeLooping=true;nativePending=true;try{const over=Math.max(0,nativeAudio.currentTime-end)%period;nativeAudio.currentTime=filmCue.musicLoopStart+over;if(ended||nativeAudio.paused)startNative(false,true)}catch(e){nativeLooping=false;nativeError='loop-seek';recoverNative('loop-seek-error')}clearTimeout(nativeSeekTimer);nativeSeekTimer=setTimeout(()=>{nativeLooping=false;if(nativeMayPlay()&&nativeAudio.paused)recoverNative('loop-retry',40)},550);soundStatus()}}
 function tickNative(){if(!iosNative||!nativeAudio||!sceneStarted||!soundWanted||nativeBlocked)return;seekNativeLoop(false);nativeRaf=requestAnimationFrame(tickNative)}
 function startNative(reset=false,recovery=false){if(!nativeMayPlay()||!asset(mobileFile)||recovery&&nativeBlocked)return Promise.resolve();const a=nativeReady();if(reset){try{if(a.currentTime>.035)a.currentTime=0}catch{}nativeLooping=false;nativeRetry=0}if(!recovery){nativeBlocked=false;nativeRetry=0;nativeError=''}a.muted=false;nativePending=true;soundStatus();try{const promise=a.play();return Promise.resolve(promise).then(()=>{if(!soundWanted||!sceneStarted){a.pause();nativePending=false;nativeLive=false;soundStatus();return}nativePending=!!a.seeking;nativeLive=!a.paused&&a.readyState>=2;nativeError='';soundStatus();cancelAnimationFrame(nativeRaf);tickNative()}).catch(e=>{nativePending=false;nativeLive=false;nativeError=e.name||'play-failed';nativeBlocked=e.name==='NotAllowedError';if(!nativeBlocked&&nativeRetry<2&&nativeMayPlay()){nativeRetry++;recoverNative('transient-play-failure',250)}soundStatus()})}catch(e){nativePending=false;nativeError=e.name||'play-failed';nativeBlocked=e.name==='NotAllowedError';soundStatus();return Promise.resolve()}}
 function syncNative(){if(!iosNative||!nativeAudio||!nativeMayPlay())return;if(playing&&!movie.paused&&!nativeAudio.seeking&&Number.isFinite(nativeAudio.duration)&&Math.abs(nativeAudio.currentTime-movie.currentTime)>.20&&movie.currentTime<7.95){try{nativeAudio.currentTime=movie.currentTime}catch{}}soundStatus()}

 let savedSound=store.get('flowerSoundPreference',null);if(!['on','off'].includes(savedSound)){savedSound=store.get('flowerSoundMuted',false)?'off':'on';store.set('flowerSoundPreference',savedSound)}
 let soundCtx=null,soundMaster=null,soundWanted=savedSound==='on',soundGeneration=0,buffers={},loads={},tracks={},soundKind=null,musicFinished=false,audioStarting=false;
 function soundStatus(){
  const audible=iosNative?soundWanted&&nativeLive&&!nativeAudio?.paused: soundWanted&&soundCtx?.state==='running'&&Object.keys(tracks).length>0;
  const blocked=sceneStarted&&soundWanted&&!audible&&(iosNative?nativeBlocked||!nativePending&&!!nativeAudio?.paused:soundCtx?.state!=='running');
  const suffix=filmCue.musicIsTemporary&&asset('music.mp3')?'（示例原创音乐与音效）':'';
  musicToggle.setAttribute('aria-pressed',String(audible));musicToggle.setAttribute('aria-label',(audible?'关闭声音':!sceneStarted?(soundWanted?'开启后播放声音，轻触静音':'当前静音，轻触开启声音'):blocked?'轻触开启声音':soundWanted?'正在准备声音':'开启声音')+suffix);
  musicToggle.title=musicToggle.getAttribute('aria-label');musicToggle.classList.toggle('audible',Boolean(audible));musicToggle.classList.toggle('sound-intended',!sceneStarted&&soundWanted);musicToggle.classList.toggle('audio-preview',Boolean(suffix));musicToggle.classList.toggle('audio-blocked',Boolean(blocked));musicToggle.classList.toggle('audio-pending',Boolean(sceneStarted&&soundWanted&&!audible&&!blocked));musicToggle.dataset.intent=soundWanted?'on':'off';musicToggle.dataset.context=iosNative?'native-media':soundCtx?.state||'not-created';musicToggle.dataset.activeTracks=iosNative&&audible?(mobileFile.startsWith('mobile-mix')?'music,mixed-sfx':'music'):Object.keys(tracks).join(',');musicToggle.dataset.audioError=iosNative?nativeError:'';
  $('.music-label',musicToggle).textContent=blocked?'轻触开启声音':suffix?'试音':'声音';musicToggle.setAttribute('aria-busy',String(soundWanted&&!audible&&!blocked))
 }
 async function loadSound(role){
  if(!asset(soundFiles[role]))return null;if(buffers[role])return buffers[role];
  if(!loads[role])loads[role]=fetch(asset(soundFiles[role]),{cache:'force-cache',credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error('音轨不可用');return r.arrayBuffer()}).then(data=>soundCtx.decodeAudioData(data)).then(b=>buffers[role]=b).catch(()=>{delete loads[role];return null});
  return loads[role]
 }
 function stopTrack(role,fade=.14){const t=tracks[role];if(!t)return;delete tracks[role];try{const now=soundCtx.currentTime;t.gain.gain.cancelScheduledValues(now);t.gain.gain.setTargetAtTime(0,now,.025);t.source.stop(now+fade)}catch{}soundStatus()}
 function musicTarget(t){if(selectedMusic)return .90;if(!playing)return .70;const k=ease((t-(filmCue.climaxAt-.72))/1.05);return .49+.33*k}
 function updateMusicCue(t){const m=tracks.music;if(!m||!soundCtx)return;const target=musicTarget(t);if(Math.abs((m.target??0)-target)<.012)return;m.target=target;m.gain.gain.cancelScheduledValues(soundCtx.currentTime);m.gain.gain.setTargetAtTime(target,soundCtx.currentTime,.11)}
 function startTrack(role,buffer,offset=0){
  if(!buffer||!soundWanted||soundCtx.state!=='running'||tracks[role])return;
  const source=soundCtx.createBufferSource(),gain=soundCtx.createGain();source.buffer=buffer;source.loop=role==='garden'||role==='music'&&(!selectedMusic||climaxLoop);if(role==='music'&&climaxLoop){source.loopStart=filmCue.musicLoopStart;source.loopEnd=Math.min(filmCue.musicLoopEnd,buffer.duration)}source.connect(gain);gain.connect(soundMaster);
  const now=soundCtx.currentTime;gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(role==='music'?musicTarget(movie.currentTime):selectedMusic?.70:1,now+.12);
  const at=source.loop?((offset%buffer.duration)+buffer.duration)%buffer.duration:Math.max(0,offset);if(!source.loop&&at>=buffer.duration)return;
  tracks[role]={source,gain,target:role==='music'?musicTarget(movie.currentTime):selectedMusic?.70:1};source.onended=()=>{if(tracks[role]?.source===source){delete tracks[role];if(role==='music'&&selectedMusic)musicFinished=true;soundStatus()}};source.start(0,at);soundStatus()
 }
 function syncSound(){
  if(iosNative){syncNative();return}if(!sceneStarted||!soundWanted||!soundCtx||soundCtx.state!=='running'||document.hidden)return;
  const want=playing&&!movie.paused&&!movie.ended?'intro':tailVisible&&((useContinuous&&!movie.paused&&movie.currentTime>=8)||(!motion.paused&&motion.classList.contains('playing')))?'garden':null;
  if(want!==soundKind){if(soundKind)stopTrack(soundKind);soundKind=want}
  if(buffers.music&&!tracks.music&&!musicFinished&&(playing||tailVisible)){const offset=selectedMusic?Math.max(0,filmCue.sourceHighlightAt-filmCue.climaxAt+(playing?movie.currentTime:8)):0;startTrack('music',buffers.music,offset)}
  if(want&&buffers[want]&&!tracks[want])startTrack(want,buffers[want],want==='intro'?movie.currentTime:useContinuous?Math.max(0,movie.currentTime-8):motion.currentTime);
  updateMusicCue(movie.currentTime);soundStatus()
 }
 let sealCtx=null,sealBuffer=null,sealBytes=null,sealDecode=null,sealSource=null,sealGain=null,secondSfxStartedAt=0,replyBuffer=null,replyBytes=null,replyDecode=null,replySource=null;
 function stopReplySound(){if(!replySource)return;try{replySource.stop()}catch{}replySource=null;delete blessing.dataset.replyAudio}
 function stopSealSound(){if(!sealSource)return;try{sealSource.stop()}catch{}sealSource=null;sealGain=null}
 function prepareSealSound(gesture=false){
  if(!AudioContextType||!soundWanted)return;
  try{const ctx=iosNative?(sealCtx||(gesture?sealCtx=new AudioContextType():null)):ensureSoundContext();if(!ctx)return;
   if(gesture&&ctx.state!=='running')ctx.resume().catch(()=>{});
   if(!sealBytes)sealBytes=fetch('/assets/signature-petal-sfx-v21-bloom.mp3?v=20261225-bloom1',{cache:'force-cache',credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error('落瓣音效不可用');return r.arrayBuffer()});
   if(!sealDecode)sealDecode=sealBytes.then(b=>ctx.decodeAudioData(b.slice(0))).then(b=>{sealBuffer=b}).catch(()=>{});
   if(!replyBytes)replyBytes=fetch('/assets/reply-flower-sfx.mp3?v=20261225-reply-flower1',{cache:'force-cache',credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error('回赠音效不可用');return r.arrayBuffer()});
   if(!replyDecode)replyDecode=replyBytes.then(b=>ctx.decodeAudioData(b.slice(0))).then(b=>{replyBuffer=b}).catch(()=>{});
  }catch{}
 }
 blessing.addEventListener('signaturesealstart',()=>{const ctx=iosNative?sealCtx:soundCtx;if(!soundWanted||document.hidden||!sceneStarted||!sealBuffer||!ctx||ctx.state!=='running')return;stopSealSound();try{const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=sealBuffer;src.connect(g);g.gain.value=.85;g.connect(iosNative?ctx.destination:soundMaster);sealSource=src;sealGain=g;src.onended=()=>{if(sealSource===src){sealSource=null;sealGain=null;blessing.dataset.sealAudio='ended'}};src.start(0);secondSfxStartedAt=performance.now();blessing.dataset.sealAudio='playing'}catch{}});
 blessing.addEventListener('replyceremonystart',()=>{const ctx=iosNative?sealCtx:soundCtx;if(!soundWanted||document.hidden||!sceneStarted||!replyBuffer||!ctx||ctx.state!=='running'||replySource)return;try{const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=replyBuffer;src.connect(g);let elapsed=(performance.now()-secondSfxStartedAt)/1000;g.gain.value=sealSource?(elapsed<3.5?.48:elapsed<4?.65:.75):.85;g.connect(iosNative?ctx.destination:soundMaster);replySource=src;src.onended=()=>{if(replySource===src){replySource=null;blessing.dataset.replyAudio='ended'}};src.start(0);blessing.dataset.replyAudio='playing'}catch{}});
 blessing.addEventListener('replyceremonycancel',stopReplySound);
 blessing.addEventListener('signaturesealcancel',()=>{stopSealSound();delete blessing.dataset.sealAudio});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){stopSealSound();stopReplySound()}});
 function muteSound(){stopReplySound();stopSealSound();delete blessing.dataset.sealAudio;soundWanted=false;if(iosNative&&nativeAudio){clearNativeRecovery();nativeAudio.pause();nativeLive=false;nativePending=false;nativeBlocked=false;nativeLooping=false;cancelAnimationFrame(nativeRaf)}store.set('flowerSoundMuted',true);store.set('flowerSoundPreference','off');const epoch=++soundGeneration;for(let k of Object.keys(tracks))stopTrack(k);soundKind=null;soundStatus();setTimeout(()=>{if(!soundWanted&&epoch===soundGeneration&&soundCtx?.state==='running')soundCtx.suspend().catch(()=>{})},180)}
 function ensureSoundContext(){if(!soundCtx){soundCtx=new AudioContextType();soundMaster=soundCtx.createGain();soundMaster.gain.value=.75;soundMaster.connect(soundCtx.destination);soundCtx.onstatechange=()=>{soundStatus();syncSound()}}return soundCtx}
 async function enableSound(){
  if(iosNative)return startNative(false);
  if(!sceneStarted||!soundWanted||!soundAvailable||!AudioContextType||document.hidden)return;
  const epoch=soundGeneration;
  try{
   ensureSoundContext();
   soundStatus();
   // A real browser may leave resume pending until its first trusted user activation. Never fabricate or force one.
   await soundCtx.resume();if(epoch!==soundGeneration||!soundWanted||soundCtx.state!=='running')return;
   if(audioStarting){syncSound();return}audioStarting=true;
   for(const role of Object.keys(soundFiles))loadSound(role).then(()=>{if(soundWanted)syncSound()});
   await Promise.all(Object.keys(soundFiles).map(loadSound));audioStarting=false;if(epoch===soundGeneration)syncSound();
  }catch{audioStarting=false;soundStatus()}
 }
 if((AudioContextType||iosNative)&&soundAvailable){
  musicToggle.hidden=false;
  musicToggle.onclick=e=>{
   if(!sceneStarted){if(soundWanted){muteSound()}else{soundWanted=true;musicFinished=false;store.set('flowerSoundMuted',false);store.set('flowerSoundPreference','on');soundGeneration++;soundStatus()}return}
   if(soundWanted&&(iosNative?nativeLive||nativePending:soundCtx?.state==='running')){muteSound();return}
   if(!soundWanted){soundWanted=true;musicFinished=false;store.set('flowerSoundMuted',false);store.set('flowerSoundPreference','on');soundGeneration++}
   enableSound();if(e.isTrusted)prepareSealSound(true)
  };
  // The first real action elsewhere on the card is also an opportunity to enable sound.
  const unlock=e=>{if(e.isTrusted&&sceneStarted&&soundWanted&&(iosNative?!nativeLive&&!nativePending:soundCtx?.state!=='running')&&!e.target.closest('#music-toggle'))enableSound()};document.addEventListener('pointerup',unlock,{passive:true});document.addEventListener('click',unlock,{passive:true});
  soundStatus();
 }
 for(const v of [movie,motion])for(const event of ['playing','pause','ended','seeked'])v.addEventListener(event,()=>{if(event==='seeked'){const role=v===movie?'intro':'garden';if(!v.loop&&tracks[role])stopTrack(role)}syncSound()});
 const morePanel=$('#more-actions');function closeMore(){more.setAttribute('aria-expanded','false');morePanel.hidden=true}more.onclick=()=>{let open=more.getAttribute('aria-expanded')!=='true';more.setAttribute('aria-expanded',String(open));morePanel.hidden=!open};document.addEventListener('pointerdown',e=>{if(!morePanel.hidden&&!morePanel.contains(e.target)&&!more.contains(e.target))closeMore()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!morePanel.hidden){closeMore();more.focus()}});morePanel.addEventListener('click',e=>{if(e.target.closest('button,a'))closeMore()});
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){motion.pause();if(useContinuous&&tailVisible)movie.pause();if(iosNative&&nativeAudio){clearNativeRecovery();nativeLooping=false}if(soundCtx?.state==='running')soundCtx.suspend().catch(()=>{})}else{if(useContinuous&&tailVisible)movie.play().then(syncSound).catch(()=>{useContinuous=false;syncLoop()});else syncLoop();if(soundWanted){if(iosNative&&nativeAudio?.ended){seekNativeLoop(true)}else if(iosNative&&nativeAudio&&!nativeAudio.paused){nativeLive=nativeAudio.readyState>=2;nativePending=!nativeLive;seekNativeLoop(false);soundStatus()}else enableSound()}}
 });
 const seenKey='flowerSeen:'+currentGiftToken,seen=page==='gift'&&store.get(seenKey);
 const recipient=$('#recipient');let tailSwitching=false,tailTimer=0;
 function stopMovie(){playing=false;cancelAnimationFrame(frameTick);movie.pause();syncSound()}
 function showTail(animate=false,cross=true,continuous=false){
  sceneStarted=true;entryPending=false;dismissEntry(true);
  if(!blessing.classList.contains('tail-standby')&&!tailSwitching&&opening.hidden){finishYear();if(!animate)finishWriting();return}
  clearTimeout(tailTimer);const keepYear=continuous&&useContinuous&&animate&&movie.currentTime<filmCue.turnEnd;if(continuous&&useContinuous){playing=false;if(!keepYear)cancelAnimationFrame(frameTick)}else{if(useContinuous&&movie.paused)useContinuous=false;stopMovie()}if(!keepYear)finishYear();else cinema.style.setProperty('--letter-veil','1');blessing.classList.remove('tail-standby');blessing.inert=false;blessing.removeAttribute('aria-hidden');tailVisible=true;if(!movie.classList.contains('playing')&&!motion.classList.contains('playing'))cinema.classList.add('static-tail');syncSound();
  lockLetterIfLate();if(animate)animateWriting();else{renderQuotePlain();finishWriting()};
  if(page==='gift')store.set(seenKey,true);
  if(cross&&!opening.hidden){
   tailSwitching=true;recipient.classList.remove('film-tail-visible');recipient.classList.add('film-finishing');syncLoop();
   requestAnimationFrame(()=>requestAnimationFrame(()=>recipient.classList.add('film-tail-visible')));
   tailTimer=setTimeout(()=>{opening.hidden=true;opening.classList.remove('transitioning','silent-sequence');recipient.classList.remove('film-finishing','film-tail-visible');tailSwitching=false;scrollTo(0,0);syncLoop()},520);
  }else{opening.hidden=true;opening.classList.remove('transitioning','silent-sequence');recipient.classList.remove('film-finishing','film-tail-visible');tailSwitching=false;scrollTo(0,0);syncLoop()}
 }
 function play(manual=false){
  bloom?.stop();tracked?.reset();seal.reset();sceneStarted=true;entryPending=false;if(manual)dismissEntry(true);
  if(!filmSource()){fullPlaybackFailed();return false}
  clearTimeout(tailTimer);tailSwitching=false;if(manual&&selectedMusic&&!iosNative){stopTrack('music');musicFinished=false}recipient.classList.remove('film-finishing','film-tail-visible');movie.classList.remove('playing');cinema.classList.remove('static-tail');motionRevealPending=false;opening.classList.remove('transitioning','silent-sequence');opening.hidden=false;blessing.classList.add('tail-standby');blessing.inert=true;blessing.setAttribute('aria-hidden','true');tailVisible=false;motion.pause();motion.classList.remove('playing');finishWriting();resetYear();scrollTo(0,0);
  let deadline=performance.now()+1300,committed=false;movie.muted=true;movie.playsInline=true;movie.loop=false;if(movie.getAttribute('src')!==filmSource())movie.src=filmSource();movie.preload='auto';
  function start(){if(committed||opening.hidden)return;if(!autoEligible||performance.now()>deadline||document.hidden)return;committed=true;if(movie.currentTime>.035)movie.currentTime=0;movie.play().then(()=>{if(opening.hidden)return;playing=true;motion.pause();movie.classList.add('playing');opening.classList.add('transitioning');dismissEntry(false);resetYear();drawYear();syncSound()}).catch(()=>fullPlaybackFailed())}
  movie.addEventListener('canplay',start,{once:true});if(movie.readyState>=3)start();
  setTimeout(()=>{if(!committed&&!opening.hidden){autoEligible=false;movie.pause();movie.removeAttribute('src');movie.load();fullPlaybackFailed()}},1550);
  return true
 }
 movie.addEventListener('waiting',()=>{if(playing&&!movie.ended&&soundCtx?.state==='running')soundCtx.suspend().catch(()=>{})});
 movie.addEventListener('playing',()=>{if(soundWanted&&soundCtx?.state==='suspended')enableSound()});
 movie.addEventListener('ended',()=>{if(useContinuous&&tailVisible){try{movie.currentTime=8;movie.play().catch(()=>{useContinuous=false;syncLoop()})}catch{useContinuous=false;syncLoop()}}else showTail(true,true)});
 movie.addEventListener('timeupdate',()=>{if(playing){if(useContinuous&&movie.currentTime>=8){showTail(true,true,true);return}opening.classList.toggle('silent-sequence',movie.currentTime>1.35);if(movie.currentTime>=3.8)prepareLoop()}});
 movie.addEventListener('error',()=>{if(!sceneStarted&&prepStage!=='ready')return;fullPlaybackFailed()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing){movie.pause();if(nativeAudio)nativeAudio.pause();}else if(sceneStarted&&playing&&!opening.hidden&&movie.paused){movie.play().catch(fullPlaybackFailed)}});
 if(asset('film.mp4')){replay.hidden=false;replay.onclick=()=>{stopReplySound();stopSealSound();delete blessing.dataset.sealAudio;autoEligible=true;if(soundWanted){if(iosNative)startNative(true);else enableSound()}play(true)}}
 const begin=$('#begin-gift'),qualityNote=$('#quality-note');
 function markQuality(){movie.dataset.quality='1080p';movie.dataset.tier='1080'}
 function openEntryGate(){clearTimeout(qualityTimer);if(sceneStarted)return;begin.disabled=false;begin.removeAttribute('aria-busy');$('span',begin).textContent='一起走进2027';qualityNote.textContent='花信已准备好'}
 function groupBudget(){const v=document.createElement('video'),vp=Boolean(v.canPlayType('video/webm; codecs="vp9"'));return !vp?2030000:5430548}
 function stepDone(bytes){prepDone+=Math.max(0,bytes||0)}
 function progress(label,n=0,total=0){if(sceneStarted)return;qualityNote.hidden=false;
  if(prepExpected<=0){qualityNote.textContent=label;return}
  const sofar=prepDone+n;prepPercent=Math.max(prepPercent,Math.min(99,Math.floor(100*sofar/prepExpected)));
  let elapsed=Math.max(.5,(performance.now()-prepStarted)/1000),rate=sofar>150000?sofar/elapsed:.75*125000;
  let remaining=Math.max(0,prepExpected-sofar),seconds=Math.ceil(remaining/Math.max(35000,rate));
  qualityNote.textContent=label+' · '+prepPercent+'%'+(seconds>5?' · 约剩'+Math.min(180,seconds)+'秒':'')
 }

 function showWaitExplanation(){if(!sceneStarted){qualityNote.hidden=false;qualityNote.textContent='网络较慢，正在完整准备花信';}}
 function waitReady(video,signal){return new Promise((resolve,reject)=>{if(video.readyState>=2)return resolve();const timer=setTimeout(()=>{off();reject(Error('解码等待'))},6000);const off=()=>{clearTimeout(timer);video.removeEventListener('loadeddata',ok);video.removeEventListener('error',bad);signal.removeEventListener('abort',bad)};const ok=()=>{off();resolve()};const bad=()=>{off();reject(Error('媒体不可用'))};video.addEventListener('loadeddata',ok,{once:true});video.addEventListener('error',bad,{once:true});signal.addEventListener('abort',bad,{once:true})})}
 async function prepareGroup(epoch,signal){if(epoch!==prepEpoch)return false;await tracked?.prepare();stepDone(220688);const v=document.createElement('video'),canVP9=Boolean(v.canPlayType('video/webm; codecs="vp9"'));
  const webm='/assets/bloom-overlay-v21.webm?v=despill2';
  const green='/assets/bloom-overlay-v1-green.mp4?v=weaknet1',hevc='/assets/bloom-overlay-v21.mov?v=despill2';
  let primary=!canVP9?green:webm;
  for(let attempt=0;attempt<3;attempt++){if(epoch!==prepEpoch||signal.aborted)return false;let mime=primary.includes('.webm')?'video/webm':primary.includes('.mov')?'video/quicktime':'video/mp4';
   let blob=await downloadForPlayback(primary,mime,signal,(n,t)=>progress('正在准备花海',n,t));if(epoch!==prepEpoch)return false;if(groupBlobURL)URL.revokeObjectURL(groupBlobURL);groupBlobURL=URL.createObjectURL(blob);
   bloom?.prepareSources({webmAlpha:primary===webm?groupBlobURL:null,green:primary===green?groupBlobURL:primary===hevc?null:green,hevcAlpha:primary===hevc?groupBlobURL:hevc});
   for(let i=0;i<120&&!bloom?.prepare()&&epoch===prepEpoch;i++)await new Promise(r=>setTimeout(r,50));
   let decoded=bloom?.element.querySelector('video');if(bloom?.prepare()&&decoded?.currentSrc?.startsWith('blob:')){stepDone(blob.size);groupPrepared=true;return true}
   let mode=bloom?.element.dataset.mode;primary=mode==='hevc-alpha'?hevc:green;bloom?.stop();if(decoded){decoded.removeAttribute('src');decoded.load()}
  }return false
 }

 async function prepareDelivery(){
  const epoch=++prepEpoch;prepAbort?.abort();const ctrl=new AbortController();prepAbort=ctrl;const signal=ctrl.signal;mainPrepared=audioPrepared=groupPrepared=false;prepDone=0;prepPercent=0;prepStarted=performance.now();mediaUnavailable=false;begin.disabled=true;begin.setAttribute('aria-busy','true');$('span',begin).textContent='花信准备中…';prepExpected=8236030+groupBudget()+220688+(soundWanted?(iosNative?862167:1220000)+162136:0);markQuality();clearTimeout(qualityTimer);qualityTimer=setTimeout(showWaitExplanation,8000);
  try{
   if(movieBlobURL){movie.pause();movie.removeAttribute('src');URL.revokeObjectURL(movieBlobURL);movieBlobURL=''}if(mobileBlobURL){nativeAudio?.pause();URL.revokeObjectURL(mobileBlobURL);mobileBlobURL='';if(nativeAudio){nativeAudio.remove();nativeAudio=null}}bloom?.stop();if(groupBlobURL){URL.revokeObjectURL(groupBlobURL);groupBlobURL=''}
   prepStage='main';progress('正在准备花开');const main=await downloadForPlayback(asset('film-continuous-1080.mp4'),'video/mp4',signal,(n,t)=>progress('正在准备花开',n,t));if(epoch!==prepEpoch)return;movieBlobURL=URL.createObjectURL(main);movie.src=movieBlobURL;movie.preload='auto';movie.load();await waitReady(movie,signal);stepDone(main.size);mainPrepared=true;
   prepStage='audio';if(soundWanted&&soundAvailable){progress('正在准备音乐');if(iosNative){
    let done=false;for(let attempt=0;attempt<2&&!done;attempt++){try{const audio=await downloadForPlayback(asset(mobileFile),mobileFile.endsWith('.m4a')?'audio/mp4':'audio/mpeg',signal,(n,t)=>progress('正在准备音乐',n,t));if(epoch!==prepEpoch)return;mobileBlobURL=URL.createObjectURL(audio);const a=nativeReady();await waitReady(a,signal);if(!a.currentSrc.startsWith('blob:'))throw Error('音轨未完整预载');stepDone(audio.size);done=true}catch(e){if(epoch!==prepEpoch||signal.aborted)return;if(nativeAudio){nativeAudio.pause();nativeAudio.remove();nativeAudio=null}if(mobileBlobURL){URL.revokeObjectURL(mobileBlobURL);mobileBlobURL=''}if(attempt===0&&asset(mp3Mobile))mobileFile=mp3Mobile;else throw e}}
   }else{ensureSoundContext();for(const role of ['music','intro','garden']){if(epoch!==prepEpoch)return;if(asset(soundFiles[role])&&!await loadSound(role))throw Error('音乐未准备好');stepDone(role==='music'?915246:role==='intro'?143948:160000)}}audioPrepared=true}else audioPrepared=true;
   if(epoch!==prepEpoch)return;
   prepStage='group';if(!await prepareGroup(epoch,signal))throw Error('花海未完整准备');if(epoch!==prepEpoch)return;
   if(soundWanted&&soundAvailable){progress('正在准备落款音效');const ss=await downloadForPlayback('/assets/signature-petal-sfx-v21-bloom.mp3?v=20261225-bloom1','audio/mpeg',signal);sealBytes=Promise.resolve(await ss.arrayBuffer());stepDone(ss.size);const rr=await downloadForPlayback('/assets/reply-flower-sfx.mp3?v=20261225-reply-flower1','audio/mpeg',signal);replyBytes=Promise.resolve(await rr.arrayBuffer());stepDone(rr.size)}
   await seal.ready?.();if(epoch!==prepEpoch)return;prepStage='ready';openEntryGate();

  }catch(e){if(epoch!==prepEpoch||signal.aborted)return;prepStage='error';begin.disabled=false;begin.removeAttribute('aria-busy');$('span',begin).textContent='重新准备花信';qualityNote.textContent='网络暂不稳定，完整花信还未加载，请重试。';qualityNote.hidden=false}
 }
 function fullPlaybackFailed(){movie.pause();bloom?.stop();tracked?.reset();if(nativeAudio)nativeAudio.pause();for(const role of Object.keys(tracks))stopTrack(role);sceneStarted=false;playing=false;entryPending=false;opening.hidden=false;opening.classList.remove('transitioning','silent-sequence');recipient.classList.remove('film-finishing','film-tail-visible');movie.classList.remove('playing');cinema.classList.remove('static-tail');blessing.classList.add('tail-standby');blessing.inert=true;entryAction.hidden=false;begin.hidden=false;begin.disabled=false;begin.classList.remove('opening-gift');entryAction.classList.remove('pressed','revealed');resetYear();prepStage='error';$('span',begin).textContent='重新准备花信';qualityNote.hidden=false;qualityNote.textContent='影片暂未能完整播放，请重试。'}
 begin.onclick=async()=>{
  if(sceneStarted||entryPending)return;if(prepStage==='error'){prepareDelivery();return}if(prepStage!=='ready')return;entryPending=true;sceneStarted=true;begin.disabled=true;begin.classList.add('opening-gift');clearTimeout(qualityTimer);entryAction.classList.add('pressed');
  // Trusted user entry is the only trigger; prepare assets beforehand but never advance media.
  if(iosNative){if(soundWanted){startNative(true);prepareSealSound(true)}if(!filmSource()){fullPlaybackFailed();return}autoEligible=true;play(false);return}
  if(soundWanted)prepareSealSound(true);const soundPromise=soundWanted?enableSound():Promise.resolve();try{if(soundWanted&&AudioContextType&&asset(soundFiles.music))await Promise.race([Promise.all([soundPromise,loadSound('music')]),new Promise(r=>setTimeout(r,900))])}catch{}
  if(!filmSource()){fullPlaybackFailed();return}
  autoEligible=true;play(false)
 };
 prepareDelivery()

 $('#accept-gift').onclick=()=>{msg('#accept-note','祝你新年快乐，愿这束花一直陪着你。');if(page==='gift')store.set(seenKey,true);};
}
for(const b of $$('[data-close]'))b.onclick=()=>b.closest('dialog').close();
for(const d of $$('dialog'))d.addEventListener('click',e=>{if(e.target===d)d.close()});
const replyFlowerGroups={friendship:[['champagne','香槟山茶','岁岁相见'],['sunflower','金盏向日葵','一路有光'],['daisy','白金小雏菊','永远自在']],love:[['pink','晨粉山茶','此心如初'],['rose','琉璃玫瑰','只想有你'],['tulip','柔粉郁金香','与你朝暮']],family:[['ivory','初白山茶','平安常伴'],['carnation','淡杏康乃馨','谢谢有你'],['lily','月白百合','家人安好']]};
const flowerMeta=Object.fromEntries(Object.entries(replyFlowerGroups).flatMap(([group,list])=>list.map(([id,title,meaning])=>[id,{group,title,meaning}])));
if(page==='gift'||localPreviewReply){
 const ceremony=createReplyCeremony({blessing:$('#blessing'),recipient:$('#recipient')});const D=$('#reply-dialog'),f=$('#reply-form'),saveBtn=$('#send-reply'),rKey=localPreviewReply?'flowerDesktopPreviewReply':'flowerReply:'+currentGiftToken;const replyPath=localPreviewReply?'/api/local-preview-replies':'/api/gifts/'+currentGiftToken+'/replies';
 const kind=(page==='preview'?readDraft():boot.gift).kind,defaultGroup=kind==='lover'?'love':['family','relative','parents','teacher','self'].includes(kind)?'family':'friendship';const allFlowersReady=Object.keys(flowerMeta).every(id=>Boolean(asset('flower-'+id+'-1.webp')));let activeFlowerGroup=defaultGroup;
 const defaultFlower=()=>allFlowersReady?replyFlowerGroups[defaultGroup][0][0]:'ivory';
 let R=store.get(rKey,null);if(!R){R={key:random(),idempotency:random(),draft:{flower:defaultFlower(),name:'',message:''}}}
 function pickGroup(group,selected){activeFlowerGroup=group;for(const b of $$('#reply-flower-tabs button'))b.setAttribute('aria-pressed',String(b.dataset.flowerGroup===group));for(const l of $$('#reply-flower-options label')){l.hidden=l.dataset.flowerGroup!==group;if(!l.hidden&&D.open){const img=l.querySelector('img[data-src]');if(img&&!img.src)img.src=img.dataset.src}}let valid=replyFlowerGroups[group].some(item=>item[0]===selected);f.elements.flower.value=valid?selected:replyFlowerGroups[group][0][0]}
 if(allFlowersReady){const box=$('#reply-flower-options');box.querySelectorAll('label').forEach(n=>n.remove());box.classList.add('real-flower-grid');for(const [group,list] of Object.entries(replyFlowerGroups))for(const [id,title,meaning] of list){let label=el('label',undefined,'real-flower-card');label.dataset.flowerGroup=group;let input=el('input');input.type='radio';input.name='flower';input.value=id;let thumb=el('img');thumb.dataset.src=flowerImage(id,0);thumb.alt='';thumb.decoding='async';let titleEl=el('span',title,'real-flower-title'),meaningEl=el('small',meaning,'real-flower-meaning');label.append(input,thumb,titleEl,meaningEl);box.append(label)}$('#reply-flower-tabs').hidden=false;for(const b of $$('#reply-flower-tabs button'))b.onclick=()=>{pickGroup(b.dataset.flowerGroup,f.elements.flower.value);saveDraft()};pickGroup(flowerMeta[R.draft.flower]?.group||defaultGroup,R.draft.flower)}
 function fillReply(x){if(allFlowersReady)pickGroup(flowerMeta[x.flower]?.group||defaultGroup,x.flower);else f.elements.flower.value=x.flower||'ivory';f.elements.name.value=x.name||'';f.elements.message.value=x.message||''}
 function saveDraft(){R.draft=values(f);store.set(rKey,R)}
 $('#return-gift').onclick=()=>{if(replyBusy||replyClosing)return;D.classList.remove('reply-sent');fillReply(R.draft);saveBtn.textContent=R.id?'保存心意':'留下一朵花';$('#withdraw-reply').hidden=!R.id;msg('#reply-status',localPreviewReply?'本机测试回赠，不写入正式花园。':'');D.showModal();if(allFlowersReady)for(const img of $$('#reply-flower-options label:not([hidden]) img[data-src]'))if(!img.src)img.src=img.dataset.src};
 f.addEventListener('input',saveDraft);f.addEventListener('change',saveDraft);
 let replyBusy=false,replyClosing=false,replyTimer=0,toastTimer=0;
 const returnCTA=$('#return-gift');const receivedNote=$('#reply-received-note');function setReceived(yes,animate=false){receivedNote.classList.remove('feedback-enter');receivedNote.textContent=yes?'你的花已经落在我的花园里':'';receivedNote.dataset.received=String(yes);receivedNote.setAttribute('aria-hidden',String(!yes));returnCTA.textContent=yes?'查看我的回赠':'回赠一朵花';if(yes&&animate){void receivedNote.offsetWidth;receivedNote.classList.add('feedback-enter');requestAnimationFrame(()=>{let r=receivedNote.getBoundingClientRect();if(r.bottom>innerHeight-16||r.top<0)receivedNote.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})})}}if(R.id){const initialReplyId=R.id;setReceived(true);api(replyPath+'/'+initialReplyId,'GET',null,R.key).then(()=>{if(R.id===initialReplyId)setReceived(true)}).catch(e=>{if(R.id===initialReplyId&&(e.status===404||e.status===401)){delete R.id;R.idempotency=random();store.set(rKey,R);setReceived(false)}})}function replyToast(text){clearTimeout(toastTimer);msg('#accept-note',text);toastTimer=setTimeout(()=>{if($('#accept-note').textContent===text)msg('#accept-note','')},2900)}
 function closeReplyAfterSuccess(text,received,ritual=null){replyClosing=true;saveBtn.disabled=true;clearTimeout(replyTimer);D.classList.add('reply-sent');const close=async()=>{if(D.open)D.close();D.classList.remove('reply-sent');if(received){if(ritual){try{await ceremony.play({...ritual,onNote:()=>setReceived(true,receivedNote.dataset.received!=='true')})}catch{ceremony.reset()}}if(receivedNote.dataset.received!=='true')setReceived(true,true);msg('#accept-note','')}else{setReceived(false);replyToast(text)}replyClosing=false;replyBusy=false;saveBtn.disabled=false;returnCTA.focus({preventScroll:true})};if(matchMedia('(prefers-reduced-motion: reduce)').matches)close();else replyTimer=setTimeout(close,320)}
 f.onsubmit=async e=>{e.preventDefault();if(replyBusy||replyClosing)return;if(!store.set(rKey,R)){msg('#reply-status','浏览器无法保留回赠钥匙，请允许本机存储后重试。',true);return}saveDraft();const payload={...R.draft};const wasNew=!R.id;const selectedImage=f.querySelector('input[name=flower]:checked')?.closest('label')?.querySelector('img');const fromRect=selectedImage?.getBoundingClientRect().toJSON();replyBusy=true;busy(saveBtn,true,'正在送出……');const fields=$$('input,textarea,[data-flower-group]',f);fields.forEach(x=>x.disabled=true);let success=false;try{let r=await api(replyPath+(R.id?'/'+R.id:''),R.id?'PATCH':'POST',{...payload,key:R.key,idempotency:R.idempotency},R.id?R.key:null);if(r.id)R.id=r.id;R.draft=payload;store.set(rKey,R);msg('#reply-status',localPreviewReply?'测试回赠已送达独立测试花园。':'你的花，已经落在我的春天里。');$('#withdraw-reply').hidden=false;returnCTA.textContent='查看我的回赠';success=true;saveBtn.textContent='心意已送达 ✓';closeReplyAfterSuccess('你的花已经落在我的花园里',true,wasNew&&r.created===true?{flower:payload.flower,asset:flowerImage(payload.flower,0),fromRect}:null)}catch(e){msg('#reply-status','还没送到，你的话已留在本机。'+e.message,true)}finally{fields.forEach(x=>x.disabled=false);if(!success){replyBusy=false;busy(saveBtn,false);if(R.id)saveBtn.textContent='保存心意'}}};
 $('#withdraw-reply').onclick=async()=>{if(replyBusy||replyClosing||!R.id||!confirm('收回你送出的这朵花？已保存的图片无法远程删除。'))return;replyBusy=true;try{await api(replyPath+'/'+R.id,'DELETE',null,R.key);store.del(rKey);R={key:random(),idempotency:random(),draft:{flower:defaultFlower(),name:'',message:''}};returnCTA.textContent='回赠一朵花';msg('#reply-status','这朵花已收回。');closeReplyAfterSuccess('花已收回',false)}catch(e){replyBusy=false;msg('#reply-status',e.message,true)}};
}
function slot(n){
 // The anchor is at the stem base, not center. All plants sit in the grass below the horizon.
 const early=[[.38,.76,.22],[.59,.72,.18],[.23,.86,.20],[.51,.65,.135],[.72,.83,.14],
 [.12,.69,.11],[.31,.63,.105],[.80,.64,.105],[.92,.72,.11],[.49,.86,.14],
 [.04,.84,.13],[.93,.95,.15],[.25,.95,.145],[.68,.95,.145],[.42,.95,.15],
 [.06,.60,.09],[.46,.56,.085],[.74,.57,.085],[.19,.56,.08],[.94,.57,.08]];
 if(n<early.length){const [x,y,w]=early[n];return{x,y,w,z:Math.round(y*1000)}}
 // Permanently assign later blooms to irregular beds, nearest to farthest. No count-dependent relayout.
 let i=n-20;const layers=[{n:25,y:.60,step:.043,w:.087,cols:9},{n:35,y:.79,step:.044,w:.102,cols:10},{n:40,y:.475,step:.025,w:.052,cols:12}];
 let layer=layers.find(l=>{if(i<l.n)return true;i-=l.n;return false});if(!layer){layer={n:50,y:.51,step:.024,w:.05,cols:12};i%=50}
 const row=Math.floor(i/layer.cols),col=i%layer.cols;
 let x=.04+.92*(col+.5+Math.sin(n*2.99)*.30)/layer.cols;
 let y=layer.y+row*layer.step+Math.sin(n*1.73)*.013;
 return{x:Math.max(.035,Math.min(.965,x)),y:Math.min(.985,y),w:layer.w*(1+Math.sin(n*.91)*.13),z:Math.round(y*1000)};
}
function flowerImage(color,num){return asset('flower-'+color+'-'+(num%3+1)+'.webp')||asset('flower-'+color+'-1.webp')}
if(page==='garden'){
 let key=store.get('flowerOwnerKey'),model=null,detailId=null,bedIndex=0,bedIds=[0];
 const fragment=location.hash.slice(1);if(tokenOK(fragment)){key=fragment;store.set('flowerOwnerKey',key);history.replaceState(null,'','/garden')}
 async function load(){try{model=await api('/api/owner','GET',null,key);$('#garden-auth').hidden=true;$('#garden-private').hidden=false;$('#owner-key').value=key;drawGarden();listGifts()}catch(e){$('#garden-auth').hidden=false;$('#garden-private').hidden=true;msg('#owner-status',e.message,true)}}
 function drawGarden(){let area=$('#flowers');area.replaceChildren();bedIds=[...new Set(model.flowers.map(x=>Math.floor(x.slot/100)))];if(!bedIds.length)bedIds=[0];bedIndex=Math.min(bedIndex,bedIds.length-1);$('#garden-beds').hidden=bedIds.length<=1;$('#bed-number').textContent='花床 '+(bedIndex+1)+' / '+bedIds.length;$('#bed-prev').disabled=bedIndex===0;$('#bed-next').disabled=bedIndex===bedIds.length-1;$('#empty-garden').hidden=model.count!==0;$('#garden-count').textContent=model.count===0?'等待第一朵花':'已收下 '+model.count+' 份花信';$('#garden-zoom').hidden=model.count<20;
 for(const x of model.flowers.filter(x=>Math.floor(x.slot/100)===bedIds[bedIndex])){let p=slot(x.slot%100),b=el('button',undefined,'flower-item');b.setAttribute('aria-label','查看'+(flowerMeta[x.flower]?.title||'一朵回赠花'));b.style.left=p.x*100+'%';b.style.top=p.y*100+'%';b.style.width=Math.max(44,p.w*area.clientWidth)+'px';b.style.zIndex=String(p.z);let src=flowerImage(x.flower,x.slot);if(src){let img=el('img');img.alt='';img.src=src;img.style.width=p.w*area.clientWidth+'px';if(p.y<.60){img.style.opacity=String(.75+(p.y-.45)*1.4);img.style.filter='blur(.22px) drop-shadow(0 1px 1px rgba(30,50,31,.20))'}b.append(img)}else b.append(el('span','花','flower-fallback'));b.onclick=async()=>{try{const v=await api('/api/owner/flowers/'+x.id,'GET',null,key);detailId=x.id;$('#detail-dialog h2').textContent=flowerMeta[v.flower]?(flowerMeta[v.flower].title+' · '+flowerMeta[v.flower].meaning):'一朵真心';$('#detail-date').textContent=new Date(v.created).toLocaleDateString('zh-CN');$('#detail-name').textContent=v.name||'一位惦记你的人';$('#detail-message').textContent=v.message||'收到了这朵真心。';$('#detail-dialog').showModal()}catch(e){alert(e.message)}};area.append(b)}
 }
 function listGifts(){let box=$('#gift-list');box.replaceChildren();if(!model.gifts.length)box.append(el('p','还没送出花信。把一束花，送给你想念的人吧。','garden-empty-gifts'));for(const g of model.gifts){let row=el('div',undefined,'gift-row');row.append(el('p',g.name?'给'+g.name:'送给你'),el('small',g.sender+' · '+new Date(g.created).toLocaleDateString('zh-CN')));let edit=el('button','修改祝福','button secondary'),revoke=el('button','撤回链接','button secondary');edit.onclick=async()=>{let sender=prompt('赠礼署名（最多12字）',g.sender);if(sender===null)return;let name=prompt('收件人称呼（可选，最多12字）',g.name);if(name===null)return;let message=prompt('祝福正文',g.message);if(message===null)return;try{await api('/api/owner/gifts/'+g.id,'PATCH',requireGift({sender,name,message,kind:g.kind}),key);load()}catch(e){alert(e.message)}};revoke.onclick=async()=>{if(!confirm('撤回后链接和回赠将无法访问，已保存图片无法远程追回。继续撤回？'))return;try{await api('/api/owner/gifts/'+g.id,'DELETE',null,key);load()}catch(e){alert(e.message)}};row.append(edit,revoke);const t=store.get('flowerGiftLinks',{})[g.id];if(t){let a=el('a','打开花礼','button secondary');a.href='/g/'+t;a.target='_blank';a.rel='noopener';row.append(a)}box.append(row)}}
 $('#owner-form').onsubmit=e=>{e.preventDefault();key=e.target.elements.key.value.trim();if(!tokenOK(key))return msg('#owner-status','管理钥匙格式不正确',true);store.set('flowerOwnerKey',key);load()};
 $('#bed-prev').onclick=()=>{if(bedIndex>0){bedIndex--;drawGarden()}};$('#bed-next').onclick=()=>{if(bedIndex<bedIds.length-1){bedIndex++;drawGarden()}};$('#garden-zoom').onclick=()=>{const on=$('#garden-zoom').getAttribute('aria-pressed')!=='true';$('#garden-zoom').setAttribute('aria-pressed',String(on));$('#garden-zoom').textContent=on?'回到整座花园':'查看局部花床';$('#garden-stage').classList.toggle('zoomed',on);drawGarden();if(on){const w=$('#garden-scroll');w.scrollLeft=(w.scrollWidth-w.clientWidth)/2;w.scrollTop=(w.scrollHeight-w.clientHeight)*.68}};
 window.addEventListener('resize',()=>{if(model)drawGarden()});
 $('#show-key').onclick=()=>$('#key-panel').hidden=!$('#key-panel').hidden;$('#copy-key').onclick=async()=>{$('#copy-key').textContent=await copy(key,$('#owner-key'))?'已复制':'请手动复制'};
 $('#owner-logout').onclick=()=>{store.del('flowerOwnerKey');key=null;$('#garden-private').hidden=true;$('#garden-auth').hidden=false};
 $('#detail-dialog').addEventListener('close',()=>{detailId=null;$('#detail-message').textContent='';$('#detail-name').textContent=''});document.addEventListener('visibilitychange',()=>{if(document.hidden&&$('#detail-dialog').open)$('#detail-dialog').close()});
 $('#remove-flower').onclick=async()=>{if(!detailId||!confirm('移出这朵花？其余花的位置不会改变。'))return;try{await api('/api/owner/flowers/'+detailId,'DELETE',null,key);$('#detail-dialog').close();load()}catch(e){alert(e.message)}};
 $('#garden-export').onclick=async()=>{const c=document.createElement('canvas');c.width=1080;c.height=1920;const ctx=c.getContext('2d');ctx.fillStyle='#f5efe3';ctx.fillRect(0,0,c.width,c.height);if(!asset('garden.webp'))return alert('正式花园素材尚未接入');try{cover(ctx,await loadImage(asset('garden.webp')),0,0,1080,1920);const veil=ctx.createLinearGradient(0,0,0,710);veil.addColorStop(0,'rgba(10,32,37,.52)');veil.addColorStop(.47,'rgba(10,32,37,.15)');veil.addColorStop(1,'rgba(10,32,37,0)');ctx.fillStyle=veil;ctx.fillRect(0,0,1080,710);for(let x of model.flowers.filter(x=>Math.floor(x.slot/100)===bedIds[bedIndex]).sort((a,b)=>slot(a.slot%100).z-slot(b.slot%100).z)){let p=slot(x.slot%100),src=flowerImage(x.flower,x.slot);if(!src)throw Error('花朵素材尚未接入');let im=await loadImage(src),w=p.w*1080,h=w*im.height/im.width;ctx.save();if(p.y<.60)ctx.globalAlpha=.75+(p.y-.45)*1.4;ctx.drawImage(im,p.x*1080-w/2,p.y*1920-h*.975,w,h);ctx.restore()}if(document.fonts?.load){try{await document.fonts.load('400 64px "NewYear Cover Serif"','我的新年花园每一朵花都是一份惦记');await document.fonts.ready}catch{}}ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='rgba(18,46,44,.35)';ctx.shadowBlur=14;ctx.shadowOffsetY=2;ctx.fillStyle='#fff0d2';ctx.font='400 150px Baskerville,Georgia,serif';ctx.fillText('2027',540,166);ctx.fillStyle='#fbf7ed';ctx.font='400 64px "NewYear Cover Serif","Noto Serif CJK SC","Songti SC",serif';ctx.fillText('我的新年花园',540,307);ctx.fillStyle='#f9f2e4';ctx.font='400 38px "NewYear Cover Serif","Noto Serif CJK SC","Songti SC",serif';ctx.fillText('每一朵花，都是一份惦记。',540,411);ctx.restore();c.toBlob(b=>{if(!b)return;const url=URL.createObjectURL(b),a=el('a');a.href=url;a.download='2027-新年花园.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)},'image/png')}catch(e){alert(e.message)}};
 if(tokenOK(key))load();
}
function loadImage(src){return new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(Error('图片无法解码'));i.src=src})}
function cover(ctx,im,x,y,w,h,zoom=1,offsetX=0,offsetY=0){let scale=Math.max(w/im.width,h/im.height)*zoom,ww=im.width*scale,hh=im.height*scale;let dx=x+(w-ww)/2+Math.max(-(ww-w)/2,Math.min((ww-w)/2,offsetX)),dy=y+(h-hh)/2+Math.max(-(hh-h)/2,Math.min((hh-h)/2,offsetY));ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.drawImage(im,dx,dy,ww,hh);ctx.restore()}
if(page==='gift'||page==='preview'){
 const dlg=$('#poster-dialog'),cv=$('#poster-canvas'),ctx=cv.getContext('2d');let mode='flower',photo=null,photoUrl=null,offX=0,offY=0,posterBlob=null,posterURL=null,drawEpoch=0,revision=0,generating=false,generationCount=0;
 const letter=page==='preview'?readDraft():boot.gift,letterFont='"NewYear Hand MaokenKai","NewYear Letter","Kaiti SC","STKaiti","KaiTi","Songti SC",serif';
 let bgCache={};$('#poster-name').value=letter.name||'';
 function background(n){if(!asset(n))return Promise.resolve(null);return bgCache[n]??=(loadImage(asset(n)).catch(()=>null))}
 function wrapLetter(text,width,size){
  ctx.font='400 '+size+'px '+letterFont;const out=[];
  for(const source of text.split('\n')){let line='',row=[];for(const char of [...source]){if(line&&ctx.measureText(line+char).width>width){const seq=[...line];const boundary=seq.findLastIndex(c=>/[。！？；，、]/.test(c));if(boundary>=Math.floor(seq.length*.62)&&boundary<seq.length-1){row.push(seq.slice(0,boundary+1).join(''));line=seq.slice(boundary+1).join('')+char}else{row.push(line);line=char}}else line+=char}row.push(line);
   if(row.length>1&&[...row.at(-1)].length<5){let prev=[...row[row.length-2]],tail=row.at(-1);let shift=Math.min(5,Math.max(0,prev.length-5));if(shift>0){row[row.length-2]=prev.slice(0,-shift).join('');row[row.length-1]=prev.slice(-shift).join('')+tail}}out.push(...row)}
  return out
 }
 function tinyPetal(x,y){ctx.save();ctx.translate(x,y);ctx.rotate(-.22);const grad=ctx.createLinearGradient(0,0,25,31);grad.addColorStop(0,'#fbefd0');grad.addColorStop(1,'#b79258');ctx.fillStyle=grad;ctx.globalAlpha=.68;ctx.beginPath();ctx.moveTo(22,1);ctx.bezierCurveTo(6,-3,0,8,6,19);ctx.bezierCurveTo(10,24,17,26,20,31);ctx.bezierCurveTo(17,19,31,13,27,6);ctx.closePath();ctx.fill();ctx.strokeStyle='#c4a26b';ctx.lineWidth=1.1;ctx.stroke();ctx.globalAlpha=.85;ctx.strokeStyle='#fff8e2';ctx.beginPath();ctx.moveTo(20,29);ctx.quadraticCurveTo(10,17,22,3);ctx.stroke();ctx.restore()}
 async function draw(){const current=++drawEpoch;
  const bg=await background(mode==='photo'?'poster-photo.webp':'poster-flower.webp')||await background('still.webp');
  if(document.fonts?.load){try{await document.fonts.load('400 32px "NewYear Hand MaokenKai"',letter.message+letter.sender+$('#poster-name').value)}catch{}}
  if(current!==drawEpoch)return false;ctx.fillStyle='#f5efe3';ctx.fillRect(0,0,1080,1440);if(bg)cover(ctx,bg,0,0,1080,1440);
  const isPhoto=mode==='photo',length=[...letter.message].length,photoH=length>110?345:length>65?425:610,rect={x:111,y:278,w:846,h:photoH};
  if(isPhoto&&photo){const layer=document.createElement('canvas');layer.width=1080;layer.height=1440;const lc=layer.getContext('2d');const radiusY=Math.min(345,rect.h*.62);lc.save();lc.beginPath();lc.ellipse(rect.x+rect.w/2,rect.y+radiusY,rect.w/2,radiusY,0,Math.PI,2*Math.PI);lc.lineTo(rect.x+rect.w,rect.y+rect.h);lc.lineTo(rect.x,rect.y+rect.h);lc.closePath();lc.clip();lc.filter='brightness('+$('#photo-bright').value+')';cover(lc,photo,rect.x,rect.y,rect.w,rect.h,Number($('#photo-zoom').value),offX,offY);lc.restore();lc.globalCompositeOperation='destination-in';const fade=lc.createLinearGradient(0,rect.y+rect.h-85,0,rect.y+rect.h);fade.addColorStop(0,'#000');fade.addColorStop(1,'transparent');lc.fillStyle=fade;lc.fillRect(0,0,1080,1440);ctx.drawImage(layer,0,0)}
  // A private letter, not a generic year-end poster. Text area is separate from the photo crop and the glass flowers.
  const paper=ctx.createLinearGradient(0,isPhoto?rect.y+rect.h:0,0,isPhoto?1360:870);paper.addColorStop(0,isPhoto?'rgba(250,245,229,0)':'rgba(250,245,229,0.23)');paper.addColorStop(.66,'rgba(250,245,229,0.15)');paper.addColorStop(1,'rgba(250,245,229,0)');ctx.fillStyle=paper;ctx.fillRect(0,isPhoto?rect.y+rect.h:0,1080,isPhoto?1440-rect.y-rect.h:870);
  const name=$('#poster-name').value.trim(),sender=letter.sender||'惦记你的人';
  ctx.fillStyle='#25423b';ctx.textAlign=isPhoto?'center':'left';ctx.font='400 '+(isPhoto?90:108)+'px Baskerville,Georgia,serif';ctx.fillText('2027',isPhoto?540:122,isPhoto?145:175);
  ctx.font='400 32px '+letterFont;ctx.fillStyle='#456056';if(isPhoto){if(name)ctx.fillText('致 '+name,540,213)}else{if(name)ctx.fillText('致 '+name,126,267)}
  // A discreet fine rule beside the date in the pure-paper version.
  if(!isPhoto){ctx.strokeStyle='#b7a176';ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(126,202);ctx.lineTo(300,202);ctx.stroke()}
  const x=isPhoto?155:126,width=isPhoto?770:828,top=isPhoto?rect.y+rect.h+72:345,bottom=isPhoto?1265:855;
  let sz=isPhoto?(length>110?31:length>65?35:42):(length>125?34:length>75?40:48),lines=wrapLetter(letter.message,width,sz),lh=sz*1.57;
  while(top+lh*(lines.length-1)+85>bottom&&sz>23){sz-=1;lines=wrapLetter(letter.message,width,sz);lh=sz*1.57}
  ctx.textAlign='left';ctx.fillStyle='#25423b';ctx.font='400 '+sz+'px '+letterFont;
  lines.forEach((line,i)=>ctx.fillText(line,x,top+i*lh));
  const signY=Math.min(bottom,top+(lines.length-1)*lh+70);ctx.textAlign='right';ctx.fillStyle='#456056';ctx.font='400 '+(isPhoto?30:34)+'px '+letterFont;ctx.fillText('— '+sender,920,signY);tinyPetal(932,signY-27);
  if(!bg){ctx.textAlign='center';ctx.font='26px sans-serif';ctx.fillText('开发预览 · 正式信笺素材尚未接入',540,1380)}
  return true
 }
 const mainBtn=$('#save-poster');
 function resetExport(){revision++;if(posterURL)URL.revokeObjectURL(posterURL);posterURL=null;posterBlob=null;$('#poster-result').hidden=true;$('#poster-result').removeAttribute('src');cv.hidden=false;$('#download-poster').hidden=true;$('#share-poster').hidden=true;$('#edit-photo').hidden=true;if(!generating){mainBtn.textContent='生成高清花信';mainBtn.disabled=false}msg('#poster-status','')}
 function setMode(m){mode=m;$('#photo-settings').hidden=m!=='photo';$('#poster-flower').setAttribute('aria-pressed',String(m==='flower'));$('#poster-photo').setAttribute('aria-pressed',String(m==='photo'));resetExport();draw()}
 $('#keep-gift').onclick=()=>{dlg.showModal();dlg.querySelector('.poster-scroll').scrollTop=0;if(!posterBlob)setMode('flower')};
 $('#poster-flower').onclick=()=>{if(mode!=='flower')setMode('flower')};$('#poster-photo').onclick=()=>{if(mode!=='photo')setMode('photo')};
 $('#photo-file').onchange=async e=>{const file=e.target.files[0];if(!file)return;if(file.size>30*1024*1024)return msg('#poster-status','照片超过30MB，请选择另一张。',true);if(photoUrl)URL.revokeObjectURL(photoUrl);photoUrl=URL.createObjectURL(file);try{photo=await loadImage(photoUrl);offX=0;offY=0;$('#photo-x').value='0';$('#photo-y').value='0';resetExport();msg('#poster-status','照片已在本机打开。');draw()}catch{photo=null;resetExport();msg('#poster-status','这台浏览器无法读取该照片格式，请选择JPEG/PNG或使用原信。',true)}};
 function cropRect(){const length=[...letter.message].length;return{x:111,y:278,w:846,h:length>110?345:length>65?425:610}}
 function cropBounds(){if(!photo)return{x:0,y:0};const r=cropRect(),scale=Math.max(r.w/photo.width,r.h/photo.height)*Number($('#photo-zoom').value);return{x:Math.max(0,(photo.width*scale-r.w)/2),y:Math.max(0,(photo.height*scale-r.h)/2)}}
 function offsetsFromSliders(){const b=cropBounds();offX=b.x*Number($('#photo-x').value)/100;offY=b.y*Number($('#photo-y').value)/100}
 for(let id of ['#photo-zoom','#photo-x','#photo-y','#photo-bright','#poster-name'])$(id).oninput=()=>{if(id!=='#poster-name')offsetsFromSliders();resetExport();draw()};
 let drag=null;cv.addEventListener('pointerdown',e=>{if(mode!=='photo'||!photo||e.pointerType!=='mouse')return;const box=cv.getBoundingClientRect(),sx=1080/box.width,sy=1440/box.height,r=cropRect(),x=(e.clientX-box.left)*sx,y=(e.clientY-box.top)*sy;if(x<r.x||x>r.x+r.w||y<r.y||y>r.y+r.h)return;drag={x:e.clientX,y:e.clientY,a:offX,b:offY};cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(!drag)return;let s=1080/cv.clientWidth,b=cropBounds();offX=Math.max(-b.x,Math.min(b.x,drag.a+(e.clientX-drag.x)*s));offY=Math.max(-b.y,Math.min(b.y,drag.b+(e.clientY-drag.y)*s));$('#photo-x').value=b.x?Math.round(offX*100/b.x):0;$('#photo-y').value=b.y?Math.round(offY*100/b.y):0;resetExport();draw()});cv.addEventListener('pointerup',()=>drag=null);cv.addEventListener('pointercancel',()=>drag=null);

 mainBtn.onclick=async()=>{
  if(generating)return;
  if(posterBlob&&posterURL){const a=$('#download-poster');a.href=posterURL;a.click();return}
  if(!asset(mode==='photo'?'poster-photo.webp':'poster-flower.webp')&&!asset('still.webp'))return msg('#poster-status','正式信笺素材尚未接入。',true);
  if(mode==='photo'&&!photo)return msg('#poster-status','先选择照片，或保存原信。',true);
  generating=true;mainBtn.disabled=true;mainBtn.textContent='正在准备花信…';const stamp=revision;msg('#poster-status','正在写入这封花信。');try{if(document.fonts?.ready)await document.fonts.ready;if(!await draw()||stamp!==revision)return;const blob=await new Promise(resolve=>cv.toBlob(resolve,'image/png'));if(!blob)throw Error('生成失败，请重试。');if(stamp!==revision)return;
   posterBlob=blob;posterURL=URL.createObjectURL(blob);generationCount++;mainBtn.dataset.generationCount=String(generationCount);$('#poster-result').src=posterURL;$('#poster-result').hidden=false;cv.hidden=true;$('#download-poster').href=posterURL;let file=new File([blob],'2027-我的花信.png',{type:'image/png'});$('#share-poster').hidden=!(navigator.canShare?.({files:[file]}));$('#edit-photo').hidden=mode!=='photo';msg('#poster-status','花信已准备好。保存或长按信笺。')
  }catch(e){msg('#poster-status',e.message||'生成失败，请重试。',true)}finally{generating=false;mainBtn.disabled=false;mainBtn.textContent=posterBlob&&posterURL?'保存花信':'生成高清花信'}
 };
 $('#edit-photo').onclick=()=>{resetExport();draw()};
 $('#share-poster').onclick=()=>{if(posterBlob)navigator.share({files:[new File([posterBlob],'2027-我的花信.png',{type:'image/png'})]}).catch(()=>{})};
 window.addEventListener('pagehide',()=>{if(posterURL)URL.revokeObjectURL(posterURL);if(photoUrl)URL.revokeObjectURL(photoUrl)});
}
