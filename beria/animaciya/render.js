const {chromium}=require('playwright'),fs=require('fs');const D=__dirname,A=process.argv;
(async()=>{const T=JSON.parse(fs.readFileSync(D+'/t.json'));const fps=24,N=Math.round(T.end*fps);const only=A[2]==='test'?A[3].split(',').map(x=>Math.round(x*fps)):null;
const S={};for(const [k,f] of Object.entries({bg:'bg2.png',c0:'c0.png',c1:'c1.png',c2:'c2.png',c3:'c3.png'}))S[k]='data:image/png;base64,'+fs.readFileSync(D+'/'+f,'base64');
fs.mkdirSync(D+'/f',{recursive:true});const b=await chromium.launch();const W=only?1:4;
await Promise.all([...Array(W)].map(async(_,w)=>{const p=await b.newPage();await p.goto('file://'+D+'/scene.html');await p.evaluate(([S,T])=>{setT(T);return ready(S)},[S,T]);
for(const i of (only||[...Array(N).keys()].filter(i=>i%W===w))){const u=await p.evaluate(t=>draw(t),i/fps);fs.writeFileSync(`${D}/f/${String(i).padStart(4,'0')}.jpg`,Buffer.from(u.split(',')[1],'base64'))}}));
await b.close();console.log(N)})();
