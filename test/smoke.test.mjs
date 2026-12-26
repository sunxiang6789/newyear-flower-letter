import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {randomBytes} from 'node:crypto';
import {mkdtempSync,rmSync,readFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {tmpdir} from 'node:os';
const key=()=>randomBytes(32).toString('hex');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
test('fresh database, 60 presets, personal gift, true reply, access controls and media ranges',async()=>{
 const tmp=mkdtempSync(join(tmpdir(),'flower-letter-test-'));
 const server=spawn(process.execPath,['server.mjs'],{env:{PATH:process.env.PATH,HOST:'127.0.0.1',PORT:'0',FLOWER_DB:join(tmp,'empty.sqlite')},stdio:['ignore','pipe','pipe']});
 let base='';
 try{
  base=await Promise.race([new Promise((ok,fail)=>{server.stdout.on('data',buf=>{const m=buf.toString().match(/listening (\d+)/);if(m)ok('http://127.0.0.1:'+m[1]);});server.on('exit',code=>fail(Error('server stopped '+code)));}),sleep(5000).then(()=>{throw Error('server startup timeout')})]);
  async function req(path,method='GET',data=null,owner=null,expected=200){
   const r=await fetch(base+path,{method,headers:{...(data?{'content-type':'application/json',origin:base}:{}),...(owner?{authorization:'Bearer '+owner}:{} )},body:data?JSON.stringify(data):undefined});
   assert.equal(r.status,expected,path);return r.json();
  }
  const home=await fetch(base+'/');assert.equal(home.status,200);assert.match(await home.text(),/写一封/);
  const health=await req('/api/health');assert.equal(health.ok,true);
  for(const file of ['hero.webp','film-continuous-1080.mp4','garden-loop-1080.mp4','bloom-overlay-v21.webm','bloom-overlay-v21.mov','bloom-overlay-v1-green.mp4','music-original-v1.mp3','mobile-mix-original.m4a','mobile-mix-original.mp3','signature-petal-sfx-v21-bloom.mp3','reply-flower-sfx.mp3','poster-flower.webp','poster-photo.webp'])assert.equal(health.assets[file],true,file);
  const range=await fetch(base+'/assets/film-continuous-1080.mp4',{headers:{Range:'bytes=0-1023'}});assert.equal(range.status,206);assert.equal((await range.arrayBuffer()).byteLength,1024);
  const src=readFileSync('public/app.js','utf8');const presets=Function('return '+src.split('const wishes=',2)[1].split('};',1)[0]+'}')();
  assert.equal(Object.keys(presets).length,12);assert.equal(Object.values(presets).flat().length,60);
  const owner=key();let giftToken='';
  for(const [kind,lines] of Object.entries(presets)){assert.equal(lines.length,5);for(const message of lines){const token=key();let payload={name:'朋友',sender:'小花',message,kind,ownerKey:owner,giftToken:token};const out=await req('/api/gifts','POST',payload);assert.equal(out.token,token);const read=await req('/api/gifts/'+token);assert.deepEqual(read,{name:payload.name,sender:payload.sender,message,kind});giftToken=token}}
  const custom=key(),customPayload={name:'朋友',sender:'小花',message:'愿来年花开，平安常伴。',kind:'custom',ownerKey:owner,giftToken:custom};
  await req('/api/gifts','POST',customPayload);
  assert.equal((await req('/api/gifts/'+custom)).message,customPayload.message);
  const replyKey=key(),idem=key(),body={key:replyKey,idempotency:idem,flower:'rose',name:'朋友',message:'谢谢你'};
  const reply=await req('/api/gifts/'+giftToken+'/replies','POST',body);assert.equal(reply.created,true);
  assert.equal((await req('/api/gifts/'+giftToken+'/replies','POST',body)).created,false);
  const mine=await req('/api/owner','GET',null,owner);assert.equal(mine.count,1);assert.equal(mine.gifts.length,61);
  await req('/api/owner','GET',null,key(),401);
  await req('/api/gifts/'+giftToken+'/replies/'+reply.id,'GET',null,key(),404);
  assert.equal((await req('/api/gifts/'+giftToken+'/replies/'+reply.id,'GET',null,replyKey)).message,'谢谢你');
  await req('/api/gifts/'+giftToken+'/replies/'+reply.id,'DELETE',null,replyKey);
  assert.equal((await req('/api/owner','GET',null,owner)).count,0);
 }finally{server.kill();await sleep(300);rmSync(tmp,{recursive:true,force:true})}
});
