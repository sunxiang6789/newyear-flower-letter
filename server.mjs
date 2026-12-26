import {createServer} from 'node:http';
import {isIP} from 'node:net';
import {DatabaseSync} from 'node:sqlite';
import {randomBytes,createHash,timingSafeEqual} from 'node:crypto';
import {readFileSync,existsSync,statSync,mkdirSync,createReadStream} from 'node:fs';
import {dirname,join,resolve,basename,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=dirname(fileURLToPath(import.meta.url)), pub=join(root,'public'), media=process.env.FLOWER_MEDIA_DIR?resolve(process.env.FLOWER_MEDIA_DIR):join(root,'media');
const dbFile=process.env.FLOWER_DB||join(root,'data/flowers.sqlite');
mkdirSync(dirname(dbFile),{recursive:true,mode:0o700});
const db=new DatabaseSync(dbFile);
db.exec('PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS owners(id TEXT PRIMARY KEY,key_hash TEXT UNIQUE NOT NULL,created INTEGER NOT NULL);CREATE TABLE IF NOT EXISTS gifts(id TEXT PRIMARY KEY,owner TEXT NOT NULL REFERENCES owners(id),token_hash TEXT UNIQUE NOT NULL,name TEXT NOT NULL,sender TEXT NOT NULL,message TEXT NOT NULL,kind TEXT NOT NULL,created INTEGER NOT NULL,revoked INTEGER,version INTEGER NOT NULL DEFAULT 1);CREATE TABLE IF NOT EXISTS replies(id TEXT PRIMARY KEY,gift TEXT NOT NULL REFERENCES gifts(id),owner TEXT NOT NULL REFERENCES owners(id),key_hash TEXT NOT NULL,idem_hash TEXT NOT NULL,flower TEXT NOT NULL,name TEXT NOT NULL,message TEXT NOT NULL,slot INTEGER NOT NULL,created INTEGER NOT NULL,revoked INTEGER,UNIQUE(gift,idem_hash),UNIQUE(owner,slot));');
const q=(s,...a)=>db.prepare(s).get(...a), all=(s,...a)=>db.prepare(s).all(...a), run=(s,...a)=>db.prepare(s).run(...a);
const hash=s=>createHash('sha256').update(String(s)).digest('hex'), id=()=>randomBytes(16).toString('hex'), now=()=>Date.now(), valid=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{32,128}$/.test(s);
// Deployment must explicitly choose a canonical HTTPS domain and independently approved public gift.
const configuredOrigin=process.env.PUBLIC_ORIGIN||'',defaultGiftToken=process.env.DEFAULT_GIFT_TOKEN||'';
let publicOrigin=null;
if(configuredOrigin){const u=new URL(configuredOrigin);if(u.protocol!=='https:'||u.username||u.password||u.pathname!=='/'||u.search||u.hash||u.origin!==configuredOrigin)throw Error('PUBLIC_ORIGIN must be exact HTTPS origin without path');publicOrigin=u.origin;}
if(defaultGiftToken&&!publicOrigin)throw Error('DEFAULT_GIFT_TOKEN requires PUBLIC_ORIGIN');
if(defaultGiftToken&&!valid(defaultGiftToken))throw Error('DEFAULT_GIFT_TOKEN must be a valid gift token');
const publicHost=publicOrigin?new URL(publicOrigin).host:null;
const canonicalIP=ip=>typeof ip==='string'&&ip.startsWith('::ffff:')&&isIP(ip.slice(7))===4?ip.slice(7):ip;
const trustedProxyIP=canonicalIP(process.env.TRUSTED_PROXY_IP||'');
if(trustedProxyIP&&(!publicOrigin||!isIP(trustedProxyIP)))throw Error('TRUSTED_PROXY_IP requires PUBLIC_ORIGIN and one exact proxy IP');
function rateClient(req){const remote=canonicalIP(req.socket.remoteAddress||'');
 if(!trustedProxyIP||remote!==trustedProxyIP)return remote;
 const raw=req.headers['x-flower-client-ip'];if(typeof raw!=='string'||!isIP(raw))return remote;return canonicalIP(raw);
}

const eq=(a,b)=>typeof a==='string'&&typeof b==='string'&&a.length===b.length&&timingSafeEqual(Buffer.from(a),Buffer.from(b));
function err(status,message){throw Object.assign(new Error(message),{status})}
function plain(s,n,required=false){if(typeof s!=='string')err(400,'输入格式不正确'); s=s.trim();if([...s].length>n||required&&!s||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u.test(s))err(400,'文字长度或格式不正确');return s}
const kinds=['friend','bestie','brother','lover','parents','family','relative','teacher','colleague','far','fans','self','custom'], colors=['ivory','pink','champagne','sunflower','daisy','rose','tulip','carnation','lily'];
function giftData(b){return {name:plain(b.name??'',12),sender:plain(b.sender??'',12,true),message:plain(b.message??'',180,true),kind:kinds.includes(b.kind)?b.kind:'custom'}}
function replyData(b){if(!colors.includes(b.flower))err(400,'请选择花朵');if(!['ivory','pink','champagne'].includes(b.flower)&&!available('flower-'+b.flower+'-1.webp'))err(400,'这朵花尚未开放');return{flower:b.flower,name:plain(b.name??'',12),message:plain(b.message??'',60)}}
function ownerKey(req){const key=req.headers.authorization?.match(/^Bearer (\S+)$/)?.[1];if(!valid(key))err(401,'需要管理钥匙');const o=q('SELECT id FROM owners WHERE key_hash=?',hash(key));if(!o)err(401,'管理钥匙无效');return o.id}
function readGift(token){if(!valid(token))err(404,'这束花不存在或已撤回');const g=q('SELECT * FROM gifts WHERE token_hash=? AND revoked IS NULL',hash(token));if(!g)err(404,'这束花不存在或已撤回');return g}
function canReply(g,replyId,req){let key=req.headers.authorization?.match(/^Bearer (\S+)$/)?.[1];if(!valid(key))err(401,'需要回赠钥匙');const x=q('SELECT * FROM replies WHERE id=? AND gift=? AND revoked IS NULL',replyId,g.id);if(!x||!eq(x.key_hash,hash(key)))err(404,'没有找到你的回赠');return x}
function tx(f){db.exec('BEGIN IMMEDIATE');try{const v=f();db.exec('COMMIT');return v}catch(e){db.exec('ROLLBACK');throw e}}
const noCache={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','Permissions-Policy':'camera=(), microphone=(), geolocation=()','Content-Security-Policy':"default-src 'self'; img-src 'self' blob: data:; media-src 'self' blob:; style-src 'self'; script-src 'self'; connect-src 'self' blob:; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"};
const json=(res,status,obj)=>{res.writeHead(status,{...noCache,'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(obj))};
async function body(req){if(!req.headers['content-type']?.startsWith('application/json'))err(415,'需要JSON');let chunks=[],n=0;for await(const c of req){n+=c.length;if(n>8192)err(413,'内容过长');chunks.push(c)}try{return JSON.parse(Buffer.concat(chunks).toString())}catch{err(400,'格式不正确')}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dataJSON=x=>JSON.stringify(x).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
const mediaFilename=n=>n==='film.mp4'?'033_琉璃花_8s_Web_v3.mp4':n;
const available=n=>existsSync(join(media,mediaFilename(n)));
const manifest=()=>Object.fromEntries(['hero.webp','transition.webp','climax.webp','still.webp','film.mp4','film-continuous.mp4','film-continuous-1080.mp4','garden-loop.mp4','garden-loop-1080.mp4','garden-fallback.jpg','music-original-v1.mp3','intro-sfx-v2.mp3','garden-sfx.mp3','reply-flower-sfx.mp3','signature-petal.webp','signature-petal-sfx-v21-bloom.mp3','bloom-overlay-v21.webm','bloom-overlay-v21.mov','bloom-overlay-v1-green.mp4','bloom-cta-atlas-v1.png','mobile-mix-original.mp3','mobile-mix-original.m4a','poster-flower.webp','poster-photo.webp','garden.webp',...colors.flatMap(f=>[1,2,3].map(i=>'flower-'+f+'-'+i+'.webp'))].map(n=>[n,available(n)]));
function render(page,gift=null,code=200){
 const assets=manifest();
 const values={
  PAGE:esc(page),PRELOAD:assets['hero.webp']&&['create','gift','preview'].includes(page)?'<link rel="preload" as="image" href="/assets/hero.webp"><link rel="preload" href="/assets/fonts/newyear-elegant-kai-v25.woff2" as="font" type="font/woff2" crossorigin>':'',
  DATA:dataJSON({page,publicOrigin,localPreviewReply:false,gift:gift?{name:gift.name,sender:gift.sender,message:gift.message,kind:gift.kind}:null,assets}),
  TO:esc(gift?.name?'给'+gift.name:'送给你'),FROM:esc(gift?.sender?'来自'+gift.sender:'来自惦记你的人'),
  MESSAGE:esc(gift?.message||'愿新的一年，心中有光。'),
  STATUS:assets['hero.webp']&&!assets['still.webp']?'尾帧尚未验收':!assets['hero.webp']?'开发预览 · 正式视觉资源待接入':''
 };
 return readFileSync(join(pub,'index.html'),'utf8').replace(/%%([A-Z]+)%%/g,(_,k)=>values[k]??'');
}
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.mp4':'video/mp4','.mp3':'audio/mpeg','.m4a':'audio/mp4','.webm':'video/webm','.mov':'video/quicktime','.svg':'image/svg+xml','.woff2':'font/woff2'};
function staticFile(req,res,dir,file){if(!/^[\w.-]+$/.test(file))err(404,'未找到资源');let p=join(dir,dir===media?mediaFilename(file):file);if(!existsSync(p)||!statSync(p).isFile())err(404,'素材暂不可用');const size=statSync(p).size;let h={...noCache,'Content-Type':mime[extname(p)]||'application/octet-stream','Cache-Control':dir===media?'public, max-age=3600':'no-cache','Accept-Ranges':'bytes'};const r=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);if(r){const start=Number(r[1]),end=Math.min(r[2]?Number(r[2]):size-1,size-1);if(start>end||start>=size){res.writeHead(416,{'Content-Range':'bytes */'+size});res.end();return}res.writeHead(206,{...h,'Content-Length':end-start+1,'Content-Range':`bytes ${start}-${end}/${size}`});if(req.method==='HEAD')res.end();else createReadStream(p,{start,end}).pipe(res)}else{res.writeHead(200,{...h,'Content-Length':size});if(req.method==='HEAD')res.end();else createReadStream(p).pipe(res)}}
const rates=new Map();let lastRateSweep=0;
function rate(req){const remote=rateClient(req),t=now();if(t-lastRateSweep>60000){for(const [k,a] of rates)if(t-a[0]>60000)rates.delete(k);lastRateSweep=t}let a=rates.get(remote)||[t,0];if(t-a[0]>60000)a=[t,0];a[1]++;rates.set(remote,a);if(a[1]>240)err(429,'暂时请求太多，请稍后再试');}
function safeOrigin(req){if(publicOrigin){if(req.headers.origin!==publicOrigin)err(403,'来源不允许');return}if(req.headers.origin){try{const o=new URL(req.headers.origin);if(o.host!==req.headers.host||!['http:','https:'].includes(o.protocol))err(403,'来源不允许')}catch{err(403,'来源不允许')}}}
const server=createServer(async(req,res)=>{
try{
let u=new URL(req.url,'http://localhost'),p=u.pathname,m=req.method;
if(publicOrigin&&req.headers.host!==publicHost)err(403,'域名不允许');
if(publicOrigin&&p==='/'&&['GET','HEAD'].includes(m)){
 if(!defaultGiftToken){res.writeHead(302,{...noCache,Location:'/create'});res.end();return;}
 try{readGift(defaultGiftToken)}catch{err(503,'公开花信尚未准备好')}
 res.writeHead(302,{...noCache,Location:'/g/'+encodeURIComponent(defaultGiftToken)});res.end();return;
}

if(p.startsWith('/api/')){rate(req);if(m!=='GET')safeOrigin(req);
if(m==='GET'&&p==='/api/health')return json(res,200,{ok:true,assets:manifest()});
if(m==='POST'&&p==='/api/gifts'){const b=await body(req),v=giftData(b);if(!valid(b.ownerKey)||!valid(b.giftToken))err(400,'安全令牌缺失');const out=tx(()=>{let o=q('SELECT id FROM owners WHERE key_hash=?',hash(b.ownerKey));if(!o){o={id:id()};run('INSERT INTO owners VALUES(?,?,?)',o.id,hash(b.ownerKey),now())}let g=q('SELECT id,owner,revoked FROM gifts WHERE token_hash=?',hash(b.giftToken));if(g){if(g.owner!==o.id||g.revoked)err(409,'链接不可复用');return{id:g.id,token:b.giftToken}}let gId=id();run('INSERT INTO gifts(id,owner,token_hash,name,sender,message,kind,created) VALUES(?,?,?,?,?,?,?,?)',gId,o.id,hash(b.giftToken),v.name,v.sender,v.message,v.kind,now());return{id:gId,token:b.giftToken}});return json(res,200,out)}
let pg=p.match(/^\/api\/gifts\/([A-Za-z0-9_-]+)(?:\/replies(?:\/([a-f0-9]+))?)?$/);
if(pg){let g=readGift(pg[1]);if(!p.includes('/replies')&&m==='GET')return json(res,200,{name:g.name,sender:g.sender,message:g.message,kind:g.kind});
if(p.endsWith('/replies')&&m==='POST'){let b=await body(req),v=replyData(b);if(!valid(b.key)||!valid(b.idempotency))err(400,'回赠令牌缺失');let out=tx(()=>{let old=q('SELECT id,key_hash,revoked FROM replies WHERE gift=? AND idem_hash=?',g.id,hash(b.idempotency));if(old){if(!eq(old.key_hash,hash(b.key))||old.revoked)err(409,'回赠不可复用');return{id:old.id,created:false}}let slot=q('SELECT COALESCE(MAX(slot),-1)+1 AS s FROM replies WHERE owner=?',g.owner).s;let rid=id();run('INSERT INTO replies(id,gift,owner,key_hash,idem_hash,flower,name,message,slot,created) VALUES(?,?,?,?,?,?,?,?,?,?)',rid,g.id,g.owner,hash(b.key),hash(b.idempotency),v.flower,v.name,v.message,slot,now());return{id:rid,created:true}});return json(res,200,out)}
if(pg[2]){let x=canReply(g,pg[2],req);if(m==='GET')return json(res,200,{id:x.id,flower:x.flower,name:x.name,message:x.message});if(m==='PATCH'){let v=replyData(await body(req));run('UPDATE replies SET flower=?,name=?,message=? WHERE id=?',v.flower,v.name,v.message,x.id);return json(res,200,{ok:true})}if(m==='DELETE'){run('UPDATE replies SET revoked=? WHERE id=?',now(),x.id);return json(res,200,{ok:true})}}
}
if(p==='/api/owner'&&m==='GET'){const owner=ownerKey(req);let gifts=all('SELECT id,name,sender,message,kind,created,version FROM gifts WHERE owner=? AND revoked IS NULL ORDER BY created DESC',owner);let flowers=all('SELECT r.id,r.flower,r.slot,r.created FROM replies r JOIN gifts g ON g.id=r.gift WHERE r.owner=? AND r.revoked IS NULL AND g.revoked IS NULL ORDER BY r.slot',owner);return json(res,200,{gifts,flowers,count:flowers.length})}
let mg=p.match(/^\/api\/owner\/(gifts|flowers)\/([a-f0-9]+)$/);if(mg){const owner=ownerKey(req);if(mg[1]==='gifts'){const g=q('SELECT id FROM gifts WHERE owner=? AND id=? AND revoked IS NULL',owner,mg[2]);if(!g)err(404,'未找到礼物');if(m==='PATCH'){const v=giftData(await body(req));run('UPDATE gifts SET name=?,sender=?,message=?,kind=?,version=version+1 WHERE id=?',v.name,v.sender,v.message,v.kind,g.id);return json(res,200,{ok:true})}if(m==='DELETE'){run('UPDATE gifts SET revoked=? WHERE id=?',now(),g.id);return json(res,200,{ok:true})}}
else{const x=q('SELECT r.id,r.flower,r.name,r.message,r.created,r.slot FROM replies r JOIN gifts g ON g.id=r.gift WHERE r.owner=? AND r.id=? AND r.revoked IS NULL AND g.revoked IS NULL',owner,mg[2]);if(!x)err(404,'未找到花朵');if(m==='GET')return json(res,200,x);if(m==='DELETE'){run('UPDATE replies SET revoked=? WHERE id=?',now(),x.id);return json(res,200,{ok:true})}}}
err(404,'接口不存在');
}
if(p.startsWith('/assets/fonts/'))return staticFile(req,res,join(media,'fonts'),decodeURIComponent(p.slice(14)));
if(p.startsWith('/assets/'))return staticFile(req,res,media,decodeURIComponent(p.slice(8)));
if(p==='/app.js'||p==='/style.css'||p==='/year-shapes.js')return staticFile(req,res,pub,p.slice(1));
if(m!=='GET'&&m!=='HEAD')err(405,'不支持该操作');
if(p==='/favicon.ico'){res.writeHead(204);res.end();return}
let page=p==='/'||p==='/create'?'create':p==='/garden'?'garden':p==='/preview'?'preview':p.startsWith('/g/')?'gift':'missing';let gift=null,code=200;
if(page==='gift'){try{gift=readGift(p.slice(3))}catch{page='missing';code=404}}
if(page==='missing')code=404;
res.writeHead(code,{...noCache,'Content-Type':'text/html; charset=utf-8'});res.end(render(page,gift,code));
}catch(e){let status=e.status||500;if(!res.headersSent)json(res,status,{error:status===500?'暂时无法完成，请稍后再试':e.message});else res.end();if(status===500)console.error('Internal request error',e.code||e.name)}
});
server.listen(Number(process.env.PORT||8787),process.env.HOST||'127.0.0.1',()=>console.log('Flower preview listening',server.address().port));
